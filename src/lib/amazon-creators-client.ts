import { AMAZON_TAG_ES, type AmazonStoreRegion } from "@/lib/amazon";

export const AMAZON_PRODUCTS_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/amazon-products";

export interface AmazonLiveItem {
  asin: string;
  country: string;
  partner_tag: string;
  marketplace: string;
  title: string | null;
  detail_page_url: string | null;
  image_large_url: string | null;
  image_medium_url: string | null;
  price_amount: number | null;
  price_currency: string | null;
  price_display: string | null;
  savings_amount: number | null;
  savings_percentage: number | null;
  list_price_display: string | null;
  availability_type: string | null;
  availability_message: string | null;
  is_buy_box_winner: boolean | null;
  merchant_name: string | null;
  in_stock: boolean;
  is_out_of_stock: boolean;
  fetched_at: string;
  expires_at?: string;
}

export interface AmazonVariation {
  asin: string;
  title: string | null;
  label: string;
  attributes: Record<string, string>;
  detail_page_url: string;
  image_url: string | null;
  price_amount: number | null;
  price_display: string | null;
  savings_percentage: number | null;
  list_price_display: string | null;
  in_stock: boolean;
  is_out_of_stock: boolean;
}

export interface AmazonBundleResult {
  live: boolean;
  items: Record<string, AmazonLiveItem>;
  searches: Record<string, AmazonLiveItem[]>;
  dimensions: string[];
  variations: AmazonVariation[];
}

interface CacheEntry<T> {
  value: T;
  expiresAt: number;
}

const MEMORY_TTL_MS = 10 * 60 * 1000;
const ASIN_RE = /^[A-Z0-9]{10}$/;

const itemCache = new Map<string, CacheEntry<AmazonLiveItem>>();
const searchCache = new Map<string, CacheEntry<AmazonLiveItem[]>>();
const variationsCache = new Map<
  string,
  CacheEntry<{ dimensions: string[]; variations: AmazonVariation[] }>
>();
const inFlight = new Map<string, Promise<unknown>>();

function getCached<T>(map: Map<string, CacheEntry<T>>, key: string): T | undefined {
  const entry = map.get(key);
  if (!entry) return undefined;
  if (entry.expiresAt <= Date.now()) {
    map.delete(key);
    return undefined;
  }
  return entry.value;
}

function setCached<T>(map: Map<string, CacheEntry<T>>, key: string, value: T): void {
  map.set(key, { value, expiresAt: Date.now() + MEMORY_TTL_MS });
}

function chunkArray<T>(arr: T[], size: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    out.push(arr.slice(i, i + size));
  }
  return out;
}

function deduplicate<T>(key: string, fn: () => Promise<T>): Promise<T> {
  const existing = inFlight.get(key) as Promise<T> | undefined;
  if (existing) return existing;
  const promise = fn().finally(() => {
    inFlight.delete(key);
  });
  inFlight.set(key, promise);
  return promise;
}

async function postAmazonEndpoint<T>(
  payload: Record<string, unknown>,
  timeoutMs = 7000
): Promise<T | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(AMAZON_PRODUCTS_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    if (!res.ok) return null;
    const data = (await res.json()) as T;
    return data;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export async function fetchAmazonBundle(params: {
  asins?: string[];
  searchQueries?: string[];
  variationAsin?: string;
  country?: AmazonStoreRegion;
}): Promise<AmazonBundleResult> {
  const country = params.country || "ES";

  // Strict Hybrid Mode: Creators API live enrichment is ES-only
  if (country !== "ES") {
    return { live: false, items: {}, searches: {}, dimensions: [], variations: [] };
  }

  const cleanAsins = Array.from(
    new Set(
      (params.asins || [])
        .map((a) => a.trim().toUpperCase())
        .filter((a) => ASIN_RE.test(a))
    )
  );

  const cleanQueries = Array.from(
    new Set(
      (params.searchQueries || [])
        .map((q) => q.trim())
        .filter(Boolean)
    )
  );

  const cleanVarAsin =
    params.variationAsin && ASIN_RE.test(params.variationAsin.trim().toUpperCase())
      ? params.variationAsin.trim().toUpperCase()
      : "";

  const items: Record<string, AmazonLiveItem> = {};
  const searches: Record<string, AmazonLiveItem[]> = {};
  let dimensions: string[] = [];
  let variations: AmazonVariation[] = [];

  const missingAsins: string[] = [];
  for (const a of cleanAsins) {
    const hit = getCached(itemCache, `ES:${a}`);
    if (hit) items[a] = hit;
    else missingAsins.push(a);
  }

  const missingQueries: string[] = [];
  for (const q of cleanQueries) {
    const hit = getCached(searchCache, `ES:${q.toLowerCase()}`);
    if (hit) searches[q] = hit;
    else missingQueries.push(q);
  }

  let needVariations = false;
  if (cleanVarAsin) {
    const hit = getCached(variationsCache, `ES:${cleanVarAsin}`);
    if (hit) {
      dimensions = hit.dimensions;
      variations = hit.variations;
    } else {
      needVariations = true;
    }
  }

  const asinChunks = chunkArray(missingAsins, 10);
  const queryChunks = chunkArray(missingQueries, 6);
  const totalCalls = Math.max(asinChunks.length, queryChunks.length, needVariations ? 1 : 0);

  if (totalCalls > 0) {
    const tasks: Promise<void>[] = [];

    for (let i = 0; i < totalCalls; i++) {
      const aChunk = asinChunks[i] || [];
      const qChunk = queryChunks[i] || [];
      const vAsin = i === 0 && needVariations ? cleanVarAsin : "";

      const key = `bundle:ES:${aChunk.join(",")}|${qChunk.join("||")}|${vAsin}`;
      tasks.push(
        deduplicate(key, async () => {
          const data = await postAmazonEndpoint<{
            ok?: boolean;
            live?: boolean;
            items?: Record<string, AmazonLiveItem>;
            searches?: Record<string, AmazonLiveItem[]>;
            dimensions?: string[];
            variations?: AmazonVariation[];
          }>({
            action: "bundle",
            country: "ES",
            partner_tag: AMAZON_TAG_ES,
            ...(aChunk.length > 0 ? { asins: aChunk } : {}),
            ...(qChunk.length > 0 ? { search_queries: qChunk } : {}),
            ...(vAsin ? { variation_asin: vAsin } : {}),
          });

          if (!data?.ok) return;

          if (data.items) {
            for (const [asin, item] of Object.entries(data.items)) {
              setCached(itemCache, `ES:${asin}`, item);
              items[asin] = item;
            }
          }

          if (data.searches) {
            for (const [q, results] of Object.entries(data.searches)) {
              const arr = Array.isArray(results) ? results : [];
              setCached(searchCache, `ES:${q.toLowerCase()}`, arr);
              searches[q] = arr;
            }
          }

          if (vAsin && Array.isArray(data.variations)) {
            const dims = Array.isArray(data.dimensions) ? data.dimensions : [];
            setCached(variationsCache, `ES:${vAsin}`, {
              dimensions: dims,
              variations: data.variations,
            });
            dimensions = dims;
            variations = data.variations;
          }
        })
      );
    }

    await Promise.all(tasks);
  }

  const hasLive =
    Object.keys(items).length > 0 ||
    Object.values(searches).some((arr) => arr.length > 0) ||
    variations.length > 0;

  return { live: hasLive, items, searches, dimensions, variations };
}

export async function fetchAmazonSearch(
  query: string,
  limit = 3,
  country: AmazonStoreRegion = "ES"
): Promise<AmazonLiveItem[]> {
  if (country !== "ES") return [];
  const clean = query.trim();
  if (!clean) return [];

  const cacheKey = `ES:${clean.toLowerCase()}`;
  const hit = getCached(searchCache, cacheKey);
  if (hit) return hit.slice(0, limit);

  return deduplicate(`search:${cacheKey}:${limit}`, async () => {
    const data = await postAmazonEndpoint<{
      ok?: boolean;
      results?: AmazonLiveItem[];
    }>({
      action: "search",
      country: "ES",
      partner_tag: AMAZON_TAG_ES,
      keywords: clean,
      limit,
    });
    const results = Array.isArray(data?.results) ? data.results : [];
    if (results.length > 0) {
      setCached(searchCache, cacheKey, results);
    }
    return results.slice(0, limit);
  });
}

export async function fetchAmazonVariations(
  asin: string,
  country: AmazonStoreRegion = "ES"
): Promise<{ dimensions: string[]; variations: AmazonVariation[] }> {
  if (country !== "ES") return { dimensions: [], variations: [] };
  const clean = asin.trim().toUpperCase();
  if (!ASIN_RE.test(clean)) return { dimensions: [], variations: [] };

  const cacheKey = `ES:${clean}`;
  const hit = getCached(variationsCache, cacheKey);
  if (hit) return hit;

  return deduplicate(`variations:${cacheKey}`, async () => {
    const data = await postAmazonEndpoint<{
      ok?: boolean;
      dimensions?: string[];
      variations?: AmazonVariation[];
    }>({
      action: "variations",
      country: "ES",
      partner_tag: AMAZON_TAG_ES,
      asin: clean,
    });
    const payload = {
      dimensions: Array.isArray(data?.dimensions) ? data.dimensions : [],
      variations: Array.isArray(data?.variations) ? data.variations : [],
    };
    setCached(variationsCache, cacheKey, payload);
    return payload;
  });
}

export function formatAmazonTimestamp(iso?: string | null): string {
  if (!iso) return "";
  try {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return "";
    return new Intl.DateTimeFormat("es-ES", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      timeZoneName: "short",
    }).format(date);
  } catch {
    return "";
  }
}

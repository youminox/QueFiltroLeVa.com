#!/usr/bin/env node
/**
 * Automated Realistic Image Pipeline (< 100 KB WebP) for QueFiltroLeVa.com
 * STRICT SAFETY RULES:
 * 1. ONLY runs for items with type === "transactional" AND requiresImage === true.
 * 2. HARD CEILING: MAX_TOTAL_IMAGES = 20 across the entire project. Refuses any API call once 20 images exist.
 * 3. Calls Supabase Edge Function `quefiltroleva-images` (gpt-image-2.5-flare, quality="low", output_format="webp").
 * 4. Compresses via `sharp` to strictly < 100 KB (< 102,400 bytes) at 840x560 and logs distinct visual specs in data/used-image-prompts.json.
 *
 * Usage:
 *   node scripts/generate-image.mjs --slug <slug>
 *   node scripts/generate-image.mjs --all-required
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const ENDPOINT = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/quefiltroleva-images";
const TOKEN = process.env.QFLV_IMG_TOKEN || "qflv-img-2026";
const MAX_BYTES = 100 * 1024;
export const MAX_TOTAL_IMAGES = 20;

const OUT_DIR = path.join(ROOT, "public", "images", "articles");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");
const SEO_PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(path.dirname(USED_PROMPTS_PATH), { recursive: true });

const CAMERA_ANGLES = [
  "35mm eye-level editorial kitchen countertop framing with natural background depth",
  "50mm shallow depth-of-field close-up focusing on crystal-clear filtered water stream and clean glass",
  "three-quarter elevated modern kitchen island composition with crisp natural shadows",
  "45-degree diagonal editorial tabletop framing beside glassware and ceramic cup",
  "85mm tight macro detail shot highlighting sleek cartridge silhouette and stainless fittings",
  "low-angle clean architectural kitchen framing emphasizing compact under-sink or faucet mount design",
  "horizontal editorial lifestyle perspective inside a bright contemporary apartment kitchen",
  "clean side-profile countertop shot showing sleek carafe proportions and pure water clarity",
  "overhead tidy flat-lay arrangement on pale matte stone surface",
  "wide daylight residential kitchen and pantry shot with subtle bokeh",
];

const LIGHTINGS = [
  "crisp morning sunlight streaming through a kitchen window with sparkling water caustics",
  "soft diffused overcast Nordic daylight creating clean specular highlights on glass and steel",
  "warm golden late-afternoon window light balancing cool aqua water reflections",
  "balanced neutral daylight studio-home illumination with gentle shadows",
  "bright airy Mediterranean sunlit kitchen interior lighting",
  "soft directional side-lighting accentuating brushed stainless steel and borosilicate glass",
  "clean natural skylight illumination inside a minimalist residential space",
];

const SETTINGS = [
  "modern white quartz kitchen countertop next to a minimalist stainless steel sink",
  "warm pale oak kitchen island with two clear drinking glasses and linen towel",
  "contemporary sunlit European apartment kitchen with subtle ceramic tile backsplash",
  "bright modern office pantry coffee corner with matte slate countertop",
  "minimalist travertine stone counter beside a brushed nickel kitchen faucet",
  "clean Scandinavian birch kitchen counter with freshly poured carafe and herbs",
  "sleek open-plan kitchen bar next to an espresso station and sunlit window",
  "organized under-sink cabinet interior with clean white matte panels and neat tubing",
  "modern spa-style tiled bathroom shower corner with brushed chrome fixtures",
  "outdoor mountain cabin wooden table overlooking soft blurred greenery",
];

const PALETTES = [
  "crystal clear glass, brushed stainless steel, crisp white, pale glacier aqua",
  "warm white quartz, matte charcoal, cool ocean teal, natural pale oak",
  "satin chrome, frosted ivory, soft mineral blue, sunlit sandstone",
  "clear borosilicate glass, muted sage ceramic, pure white, soft slate",
  "polished aluminum, glacier mist blue, chalk white, honey wood",
  "deep ocean navy accent, crisp porcelain white, transparent water, warm stone",
  "matte graphite, clean silver steel, airy pale cyan, pale linen",
  "warm travertine beige, clear glass reflections, brushed nickel, seafoam tint",
  "cool birch wood, satin white polymer, crystal water sparkles, slate shadow",
  "brushed stainless, frosted white, crisp sky reflection, natural walnut",
];

function loadUsedPrompts() {
  if (!fs.existsSync(USED_PROMPTS_PATH)) return [];
  try {
    const raw = JSON.parse(fs.readFileSync(USED_PROMPTS_PATH, "utf8"));
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

function saveUsedPrompts(list) {
  fs.writeFileSync(USED_PROMPTS_PATH, JSON.stringify(list, null, 2) + "\n", "utf8");
}

function countExistingImagesOnDisk() {
  if (!fs.existsSync(OUT_DIR)) return 0;
  return fs.readdirSync(OUT_DIR).filter((f) => f.endsWith(".webp")).length;
}

function buildUniquePromptParts(item, index, usedPrompts) {
  const usedSignatures = new Set(usedPrompts.map((u) => u.signature));
  let chosen = null;

  for (let offset = 0; offset < 120; offset++) {
    const aIdx = (index + offset) % CAMERA_ANGLES.length;
    const lIdx = (index * 3 + offset + 1) % LIGHTINGS.length;
    const sIdx = (index * 5 + offset + 2) % SETTINGS.length;
    const pIdx = (index * 7 + offset + 3) % PALETTES.length;
    const signature = `${aIdx}-${lIdx}-${sIdx}-${pIdx}`;
    if (!usedSignatures.has(signature) || offset === 119) {
      chosen = {
        angle: CAMERA_ANGLES[aIdx],
        lighting: LIGHTINGS[lIdx],
        setting: SETTINGS[sIdx],
        palette: PALETTES[pIdx],
        signature,
      };
      break;
    }
  }

  const subject = item.uniqueVisualBrief || item.title;
  const action = "authentically staged for photorealistic home appliance and pure water editorial photography";
  const prompt = `${subject}, ${action}, shot with ${chosen.angle}, ${chosen.lighting}, in a ${chosen.setting}, color palette featuring ${chosen.palette}`;
  return { ...chosen, subject, action, prompt };
}

async function compressUnder100KB(rawBuffer, outPath) {
  let width = 840;
  let height = 560;
  let quality = 78;

  for (let attempt = 0; attempt < 12; attempt++) {
    const outBuf = await sharp(rawBuffer)
      .resize(width, height, { fit: "cover", position: "centre" })
      .webp({ quality, effort: 6 })
      .toBuffer();

    if (outBuf.length < MAX_BYTES) {
      fs.writeFileSync(outPath, outBuf);
      return { bytes: outBuf.length, width, height, quality };
    }

    if (quality > 42) {
      quality -= 8;
    } else {
      width = Math.round(width * 0.9);
      height = Math.round(height * 0.9);
      quality = Math.max(36, quality - 4);
    }
  }

  const fallbackBuf = await sharp(rawBuffer)
    .resize(660, 440, { fit: "cover", position: "centre" })
    .webp({ quality: 32, effort: 6 })
    .toBuffer();
  fs.writeFileSync(outPath, fallbackBuf);
  return { bytes: fallbackBuf.length, width: 660, height: 440, quality: 32 };
}

async function generateForItem(item, index, usedPrompts) {
  if (item.type !== "transactional" || !item.requiresImage) {
    throw new Error(`BLOCKED: ${item.slug} is not an eligible requiresImage transactional item.`);
  }

  const outPath = path.join(OUT_DIR, `${item.slug}.webp`);
  if (fs.existsSync(outPath)) {
    const existingSize = fs.statSync(outPath).size;
    if (existingSize > 0 && existingSize < MAX_BYTES) {
      console.log(`[SKIP] ${item.slug}.webp already exists (${(existingSize / 1024).toFixed(1)} KB)`);
      return { skipped: true, bytes: existingSize };
    }
  }

  const currentCount = countExistingImagesOnDisk();
  if (currentCount >= MAX_TOTAL_IMAGES && !fs.existsSync(outPath)) {
    throw new Error(`HARD CAP REACHED: ${currentCount}/${MAX_TOTAL_IMAGES} images already exist. Refusing API call.`);
  }

  const parts = buildUniquePromptParts(item, index, usedPrompts);
  console.log(`[GEN ${currentCount + 1}/${MAX_TOTAL_IMAGES}] ${item.slug}...`);

  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-qflv-token": TOKEN,
    },
    body: JSON.stringify({
      slug: item.slug,
      prompt: parts.prompt,
      size: "landscape",
    }),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data?.ok || !data?.b64_json) {
    throw new Error(`Image API failed for ${item.slug}: HTTP ${res.status} ${JSON.stringify(data)}`);
  }

  const rawBuf = Buffer.from(data.b64_json, "base64");
  const compressed = await compressUnder100KB(rawBuf, outPath);
  if (compressed.bytes >= MAX_BYTES) {
    throw new Error(`Failed to compress ${item.slug}.webp under 100 KB (got ${compressed.bytes} bytes)`);
  }

  const entry = {
    slug: item.slug,
    title: item.title,
    subject: parts.subject,
    action: parts.action,
    angle: parts.angle,
    lighting: parts.lighting,
    setting: parts.setting,
    palette: parts.palette,
    signature: parts.signature,
    model: "gpt-image-2.5-flare",
    quality: "low",
    bytes: compressed.bytes,
    width: compressed.width,
    height: compressed.height,
    createdAt: new Date().toISOString(),
  };

  const existingIdx = usedPrompts.findIndex((u) => u.slug === item.slug);
  if (existingIdx >= 0) usedPrompts[existingIdx] = entry;
  else usedPrompts.push(entry);
  saveUsedPrompts(usedPrompts);

  console.log(
    `[OK] ${item.slug}.webp -> ${(compressed.bytes / 1024).toFixed(1)} KB (${compressed.width}x${compressed.height}, q=${compressed.quality})`
  );
  return entry;
}

async function main() {
  const args = process.argv.slice(2);
  const plan = JSON.parse(fs.readFileSync(SEO_PLAN_PATH, "utf8"));
  const required = plan.filter((p) => p.type === "transactional" && p.requiresImage);

  if (required.length > MAX_TOTAL_IMAGES) {
    throw new Error(`seo-plan.json has ${required.length} requiresImage items, exceeding cap ${MAX_TOTAL_IMAGES}`);
  }

  const usedPrompts = loadUsedPrompts();

  if (args.includes("--all-required")) {
    for (let i = 0; i < required.length; i++) {
      await generateForItem(required[i], i, usedPrompts);
    }
    console.log(`\nDone! Total images on disk: ${countExistingImagesOnDisk()}/${MAX_TOTAL_IMAGES}`);
    return;
  }

  const slugFlag = args.indexOf("--slug");
  if (slugFlag >= 0 && args[slugFlag + 1]) {
    const targetSlug = args[slugFlag + 1];
    const idx = required.findIndex((p) => p.slug === targetSlug);
    if (idx < 0) {
      throw new Error(`Slug ${targetSlug} is not marked requiresImage: true in data/seo-plan.json`);
    }
    await generateForItem(required[idx], idx, usedPrompts);
    return;
  }

  console.log("Usage:\n  node scripts/generate-image.mjs --slug <slug>\n  node scripts/generate-image.mjs --all-required");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

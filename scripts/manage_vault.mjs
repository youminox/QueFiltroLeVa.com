#!/usr/bin/env node
/**
 * Vault Manager CLI for QueFiltroLeVa.com (Vercel ISR revalidate=86400)
 * Commands:
 *   node scripts/manage_vault.mjs status
 *   node scripts/manage_vault.mjs release --count 10
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");

function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

function loadPlan() {
  return JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
}

function savePlan(plan) {
  const lines = ["[", ...plan.map((obj, i) => `  ${JSON.stringify(obj)}${i < plan.length - 1 ? "," : ""}`), "]"];
  fs.writeFileSync(PLAN_PATH, lines.join("\n") + "\n", "utf8");
}

function statusCmd() {
  const plan = loadPlan();
  const today = todayIso();
  const active = [];
  const locked = [];
  const byMonth = new Map();

  for (const item of plan) {
    const isPub = item.seoStatus === "indexed" || (item.seoStatus === "vault" && item.releaseAt <= today);
    if (isPub) active.push(item);
    else locked.push(item);

    const ym = (item.releaseAt || "unknown").slice(0, 7);
    byMonth.set(ym, (byMonth.get(ym) || 0) + 1);
  }

  const completed = plan.filter((p) => p.status === "completed").length;
  console.log(`=== QueFiltroLeVa.com Vault Status (${today}) ===`);
  console.log(`Total planificado : ${plan.length}`);
  console.log(`Redactados disco  : ${completed}/${plan.length}`);
  console.log(`Activos hoy       : ${active.length} (${((active.length / plan.length) * 100).toFixed(1)}%)`);
  console.log(`En bóveda futura  : ${locked.length} (${((locked.length / plan.length) * 100).toFixed(1)}%)`);
  console.log(`Con imagen WebP   : ${plan.filter((p) => p.requiresImage).length}/20`);
  console.log("\nCalendario por mes (YYYY-MM):");
  for (const [ym, cnt] of [...byMonth.entries()].sort()) {
    console.log(`  ${ym}: ${cnt} artículos`);
  }
}

function releaseCmd(count) {
  const plan = loadPlan();
  const today = todayIso();
  const candidates = plan
    .filter((p) => p.seoStatus === "vault" && p.releaseAt > today)
    .sort((a, b) => a.releaseAt.localeCompare(b.releaseAt))
    .slice(0, count);

  if (candidates.length === 0) {
    console.log("No hay artículos pendientes en bóveda futura para adelantar.");
    return;
  }

  const slugs = new Set(candidates.map((c) => c.slug));
  for (const item of plan) {
    if (slugs.has(item.slug)) {
      item.seoStatus = "indexed";
      item.releaseAt = today;
      const fp = path.join(ARTICLES_DIR, `${item.slug}.json`);
      if (fs.existsSync(fp)) {
        const a = JSON.parse(fs.readFileSync(fp, "utf8"));
        a.seoStatus = "indexed";
        a.releaseAt = today;
        a.publishedAt = today;
        a.updatedAt = today;
        fs.writeFileSync(fp, JSON.stringify(a, null, 2) + "\n", "utf8");
      }
    }
  }
  savePlan(plan);
  console.log(`Adelantados ${candidates.length} artículos a activos (${today}). Ejecuta: node scripts/rebuild-article-index.mjs`);
}

const args = process.argv.slice(2);
const cmd = args[0] || "status";
if (cmd === "status") {
  statusCmd();
} else if (cmd === "release") {
  const idx = args.indexOf("--count");
  const count = idx >= 0 ? Math.max(1, Number(args[idx + 1] || 5)) : 5;
  releaseCmd(count);
} else {
  console.log("Uso:\n  node scripts/manage_vault.mjs status\n  node scripts/manage_vault.mjs release --count 10");
}

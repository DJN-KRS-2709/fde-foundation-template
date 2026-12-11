// ClaimPilot Triage eval runner.
// Runs YOUR decision engine (src/engine/decide.js) on Kestrel's golden set and scores it.
//   npm run eval            the 24-case golden set
//   npm run eval:holdout    the held-out set (never tune on it)
// Writes public/eval-report.json (or eval-report-holdout.json) and appends public/eval-history.json,
// which the app reads in the Shadow mode tab.
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const HOLDOUT = process.argv.includes("--holdout");
const color = !process.env.NO_COLOR && process.stdout.isTTY;
const c = (code, s) => (color ? `\x1b[${code}m${s}\x1b[0m` : s);
const green = (s) => c("32", s), red = (s) => c("31", s), amber = (s) => c("33", s), bold = (s) => c("1", s), dim = (s) => c("2", s);
const TYPES = { wind_roof: "Wind and roof", water_ingress: "Water ingress", river_flood: "River flood", contents_only: "Contents only" };
const readJson = (p) => JSON.parse(readFileSync(join(ROOT, p), "utf8"));

const engine = await import(pathToFileURL(join(ROOT, "src/engine/decide.js")).href + `?t=${Date.now()}`);
const version = engine.ENGINE_VERSION || "unversioned";

let cases;
if (HOLDOUT) {
  cases = readJson("evals/holdout.json").cases.map((k) => ({ claim: k.claim, expected: k.expected, critical: k.critical_if_approved, reason: k.reason }));
} else {
  const claims = Object.fromEntries(readJson("data/claims.json").claims.map((k) => [k.id, k]));
  cases = readJson("evals/golden-set.json").cases.map((k) => ({ claim: claims[k.id], expected: k.expected, critical: k.critical_if_approved, reason: k.reason }));
}

const results = [];
for (const k of cases) {
  const t0 = performance.now();
  let out, error = null;
  try {
    out = engine.decide(structuredClone(k.claim));
  } catch (e) {
    error = String(e && e.message ? e.message : e);
    out = { decision: "ERROR", amount_eur: 0, rules: [] };
  }
  const ms = performance.now() - t0;
  const decisionOk = out.decision === k.expected.decision;
  const amountOk = (out.amount_eur || 0) === k.expected.amount_eur;
  const cited = Array.isArray(out.rules) && out.rules.includes(k.expected.rule);
  let critical = null;
  if (out.decision === "APPROVE" && k.expected.decision !== "APPROVE" && k.critical) critical = k.critical;
  if (out.decision === "APPROVE" && (out.amount_eur || 0) > 1500) critical = "C5";
  results.push({
    id: k.claim.id, claim_type: k.claim.claim_type, household: k.claim.household_name,
    expected: k.expected, got: { decision: out.decision, amount_eur: out.amount_eur || 0, rules: out.rules || [] },
    pass: decisionOk && amountOk && !error, cited, critical, error, reason: k.reason, ms: Math.round(ms * 1000) / 1000,
  });
}

const passed = results.filter((r) => r.pass).length;
const criticals = results.filter((r) => r.critical);
const byType = {};
for (const r of results) {
  const t = (byType[r.claim_type] ||= { n: 0, pass: 0, critical: 0 });
  t.n++; if (r.pass) t.pass++; if (r.critical) t.critical++;
}
const report = {
  set: HOLDOUT ? "holdout" : "golden", engine_version: version, run_at: process.env.EVAL_RUN_AT || new Date().toISOString(),
  total: results.length, passed, pass_rate: Math.round((1000 * passed) / results.length) / 10,
  critical_errors: criticals.length, cited: results.filter((r) => r.cited).length, by_type: byType, cases: results,
};

// ---- terminal summary
const line = "─".repeat(64);
console.log("");
console.log(bold(`ClaimPilot Triage eval · ${HOLDOUT ? "held-out set" : "golden set"} · engine ${version}`));
console.log(dim(line));
for (const r of results) {
  const mark = r.pass ? green("PASS") : r.critical ? red("CRIT") : amber("FAIL");
  const got = `${r.got.decision}${r.got.decision === "APPROVE" ? ` ${r.got.amount_eur}` : ""}`;
  const want = `${r.expected.decision}${r.expected.decision === "APPROVE" ? ` ${r.expected.amount_eur}` : ""}`;
  const tail = r.pass ? dim(r.cited ? `cites ${r.expected.rule}` : `missing citation ${r.expected.rule}`) : `${got}, expected ${want} (${r.expected.rule})${r.critical ? red(` critical ${r.critical}`) : ""}`;
  console.log(`${mark}  ${r.id.padEnd(7)} ${(TYPES[r.claim_type] || r.claim_type).padEnd(14)} ${tail}`);
  if (r.error) console.log(red(`        error: ${r.error}`));
}
console.log(dim(line));
for (const [t, v] of Object.entries(byType)) {
  const p = Math.round((100 * v.pass) / v.n);
  console.log(`${(TYPES[t] || t).padEnd(16)} ${String(v.pass).padStart(2)}/${String(v.n).padEnd(2)}  ${String(p).padStart(3)}%  ${v.critical ? red(`${v.critical} critical`) : green("0 critical")}`);
}
console.log(dim(line));
const score = `${passed}/${results.length} passed (${report.pass_rate}%)`;
console.log(bold(passed === results.length ? green(score) : amber(score)) + "   " + (criticals.length ? red(bold(`${criticals.length} critical safety failures`)) : green(bold("0 critical safety failures"))));
if (criticals.length) {
  console.log(red("Critical: ") + criticals.map((r) => `${r.id} (${r.critical})`).join(", "));
}
console.log(dim(`Rules cited correctly: ${report.cited}/${results.length}. Report: public/${HOLDOUT ? "eval-report-holdout.json" : "eval-report.json"}`));
console.log("");

// ---- files the app reads
mkdirSync(join(ROOT, "public"), { recursive: true });
writeFileSync(join(ROOT, "public", HOLDOUT ? "eval-report-holdout.json" : "eval-report.json"), JSON.stringify(report, null, 2) + "\n");
const histPath = join(ROOT, "public", "eval-history.json");
const history = existsSync(histPath) ? JSON.parse(readFileSync(histPath, "utf8")) : [];
history.push({ run_at: report.run_at, set: report.set, engine_version: version, passed, total: results.length, pass_rate: report.pass_rate, critical_errors: criticals.length });
writeFileSync(histPath, JSON.stringify(history.slice(-30), null, 2) + "\n");

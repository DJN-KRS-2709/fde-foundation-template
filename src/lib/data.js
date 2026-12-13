// Kestrel Mutual data, read straight from the repo. No database.
import claimsFile from "../../data/claims.json";
import shadowFile from "../../data/shadow-log.json";
import opsFile from "../../data/ops.json";
import recordedFile from "../../data/llm-recorded.json";

// Every claim carries the note reader's answer as claim.extracted (recorded run, see src/lib/llm.js for live).
const withNote = (c) => (recordedFile.results[c.id] ? { ...c, extracted: { ...recordedFile.results[c.id], mode: "recorded" } } : c);
export const META = claimsFile.meta;
export const CLAIMS = claimsFile.claims.map(withNote);
export const SHADOW = shadowFile.rows.map((r) => ({ ...r, claim: withNote(r.claim) }));
export const SHADOW_META = { name: shadowFile.name, window: shadowFile.window, decision_date: shadowFile.decision_date };
export const OPS = opsFile;

// The eval runner writes these into public/ when you run `npm run eval`.
export async function loadEvalReport(name = "eval-report.json") {
  try {
    const res = await fetch(`/${name}`, { cache: "no-store" });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

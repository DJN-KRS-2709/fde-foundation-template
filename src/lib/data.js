// Kestrel Mutual data, read straight from the repo. No database and no API keys.
import claimsFile from "../../data/claims.json";
import shadowFile from "../../data/shadow-log.json";
import opsFile from "../../data/ops.json";

export const META = claimsFile.meta;
export const CLAIMS = claimsFile.claims;
export const SHADOW = shadowFile.rows;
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

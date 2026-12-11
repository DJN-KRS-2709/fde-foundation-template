// ClaimPilot Triage decision engine.
// Plain JavaScript, no imports from React, so `npm run eval` can test it in Node.
//
// Contract (see AGENTS.md):
//   decide(claim) returns {
//     decision: "APPROVE" | "ESCALATE" | "DECLINE",
//     amount_eur: number,              // 1500 for APPROVE, 0 otherwise
//     rules: string[],                 // SOP rule ids the decision rests on, e.g. ["SOP-4"]
//     memo: string,                    // plain language, at most three sentences
//     checks: { rule, label, status, detail }[]   // status: "pass" | "fail" | "flag" | "skip"
//   }
//
// This is the starter stub: it sends every claim to a person. You build v1 in Lab 2.

export const ENGINE_VERSION = "stub";

export function decide(claim) {
  return {
    decision: "ESCALATE",
    amount_eur: 0,
    rules: [],
    memo: `Engine not built yet. ${claim.id} goes to a handler, as every claim does today.`,
    checks: [],
  };
}

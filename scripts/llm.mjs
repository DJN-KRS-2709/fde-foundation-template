// The note reader: one LLM call per handler note, returning { water_source, habitable, confidence, evidence }.
// Used by `npm run eval` (Node) and by the local dev server (vite.config.js), never by the browser directly,
// so the API key stays on your machine. With no key, everything uses data/llm-recorded.json ("Recorded run").
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

// List prices in US dollars per million tokens, used for the cost estimate. Override with LLM_PRICE_IN and LLM_PRICE_OUT in .env.
const DEFAULTS = {
  openai: { model: "gpt-4.1-mini", base: "https://api.openai.com/v1", priceIn: 0.4, priceOut: 1.6 },
  anthropic: { model: "claude-haiku-4-5", base: "https://api.anthropic.com", priceIn: 1, priceOut: 5 },
};
export const PROMPT_VERSION = "extract-v1";
const SYSTEM = [
  "You read one handler note from a home insurance storm claim.",
  "Return JSON only, with exactly these keys:",
  '{"water_source": "rain" | "pipe" | "river" | "canal" | null, "habitable": true | false | null, "confidence": number from 0 to 1, "evidence": "the shortest quote from the note that supports your answer"}',
  "Use null when the note does not say. Never guess.",
  "confidence is how sure you are about water_source when the note mentions water, otherwise how sure you are about habitable.",
  "Canal or river overflowing counts as canal or river. Water through a roof, skylight or ceiling is rain.",
].join("\n");

// Reads KEY=VALUE lines from .env without adding a dependency. Values already in the environment win.
export function loadEnv(root) {
  const env = { ...process.env };
  const f = join(root, ".env");
  if (existsSync(f)) {
    for (const line of readFileSync(f, "utf8").split(/\r?\n/)) {
      const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
      if (m && env[m[1]] === undefined) env[m[1]] = m[2].replace(/^["']|["']$/g, "");
    }
  }
  return env;
}

// Which provider runs, or null for a recorded run. LLM_MODE=recorded forces the recorded run even with a key.
export function llmConfig(env) {
  if ((env.LLM_MODE || "").toLowerCase() === "recorded") return null;
  const provider = env.LLM_PROVIDER || (env.OPENAI_API_KEY ? "openai" : env.ANTHROPIC_API_KEY ? "anthropic" : null);
  const key = provider === "openai" ? env.OPENAI_API_KEY : provider === "anthropic" ? env.ANTHROPIC_API_KEY : null;
  if (!provider || !key || !DEFAULTS[provider]) return null;
  const d = DEFAULTS[provider];
  return {
    provider, key, model: env.LLM_MODEL || d.model,
    base: (provider === "openai" ? env.OPENAI_BASE_URL : env.ANTHROPIC_BASE_URL) || d.base,
    priceIn: Number(env.LLM_PRICE_IN || d.priceIn), priceOut: Number(env.LLM_PRICE_OUT || d.priceOut),
  };
}

export function publicStatus(cfg) {
  return cfg ? { mode: "live", provider: cfg.provider, model: cfg.model } : { mode: "recorded", provider: null, model: null };
}

function parse(text) {
  const m = String(text || "").match(/\{[\s\S]*\}/);
  const o = m ? JSON.parse(m[0]) : {};
  const src = ["rain", "pipe", "river", "canal"].includes(o.water_source) ? o.water_source : null;
  const conf = Math.max(0, Math.min(1, Number(o.confidence) || 0));
  return { water_source: src, habitable: typeof o.habitable === "boolean" ? o.habitable : null, confidence: Math.round(conf * 100) / 100, evidence: String(o.evidence || "").slice(0, 160) };
}

// One live call. Returns the extraction plus measured tokens, cost and latency.
export async function extractLive(cfg, note) {
  const t0 = performance.now();
  let res, data, text, tin, tout;
  if (cfg.provider === "openai") {
    res = await fetch(`${cfg.base}/chat/completions`, {
      method: "POST", headers: { "content-type": "application/json", authorization: `Bearer ${cfg.key}` },
      body: JSON.stringify({ model: cfg.model, temperature: 0, response_format: { type: "json_object" }, messages: [{ role: "system", content: SYSTEM }, { role: "user", content: note }] }),
    });
    data = await res.json();
    if (!res.ok) throw new Error(data?.error?.message || `HTTP ${res.status}`);
    text = data.choices?.[0]?.message?.content; tin = data.usage?.prompt_tokens || 0; tout = data.usage?.completion_tokens || 0;
  } else {
    res = await fetch(`${cfg.base}/v1/messages`, {
      method: "POST", headers: { "content-type": "application/json", "x-api-key": cfg.key, "anthropic-version": "2023-06-01" },
      body: JSON.stringify({ model: cfg.model, max_tokens: 200, temperature: 0, system: SYSTEM, messages: [{ role: "user", content: note }] }),
    });
    data = await res.json();
    if (!res.ok) throw new Error(data?.error?.message || `HTTP ${res.status}`);
    text = data.content?.find((b) => b.type === "text")?.text; tin = data.usage?.input_tokens || 0; tout = data.usage?.output_tokens || 0;
  }
  const latency_ms = Math.round(performance.now() - t0);
  const cost_usd = (tin * cfg.priceIn + tout * cfg.priceOut) / 1e6;
  return { ...parse(text), mode: "live", provider: cfg.provider, model: cfg.model, tokens_in: tin, tokens_out: tout, cost_usd, latency_ms };
}

// Reads every claim's note: live when a key is set, otherwise from the recorded run. Never throws:
// a failed live call falls back to the recorded answer for that claim and is counted as an error.
export async function extractAll(root, claims, env = loadEnv(root)) {
  const recorded = JSON.parse(readFileSync(join(root, "data/llm-recorded.json"), "utf8")).results;
  const cfg = llmConfig(env);
  const results = {}, errors = [];
  if (!cfg) {
    for (const c of claims) if (recorded[c.id]) results[c.id] = { ...recorded[c.id], mode: "recorded" };
    return { status: publicStatus(null), results, summary: { calls: 0, tokens_in: 0, tokens_out: 0, cost_usd: 0, latency_ms_median: null, errors } };
  }
  const queue = claims.filter((c) => c.handler_note);
  const lat = [];
  let tin = 0, tout = 0, cost = 0, i = 0;
  async function worker() {
    while (i < queue.length) {
      const c = queue[i++];
      try {
        const r = await extractLive(cfg, c.handler_note);
        results[c.id] = r; lat.push(r.latency_ms); tin += r.tokens_in; tout += r.tokens_out; cost += r.cost_usd;
      } catch (e) {
        errors.push(`${c.id}: ${e.message}`);
        if (recorded[c.id]) results[c.id] = { ...recorded[c.id], mode: "recorded" };
      }
    }
  }
  await Promise.all(Array.from({ length: Math.min(6, queue.length) }, worker));
  lat.sort((a, b) => a - b);
  const med = lat.length ? (lat.length % 2 ? lat[(lat.length - 1) / 2] : Math.round((lat[lat.length / 2 - 1] + lat[lat.length / 2]) / 2)) : null;
  return { status: publicStatus(cfg), results, summary: { calls: lat.length, tokens_in: tin, tokens_out: tout, cost_usd: cost, latency_ms_median: med, errors } };
}

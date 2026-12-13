// The note reader in the browser. It never sees an API key: it asks the local dev server,
// which calls the LLM only when a key is set in .env. Otherwise it is a recorded run.
export async function noteReaderStatus() {
  try {
    const res = await fetch("/api/llm/status", { cache: "no-store" });
    if (!res.ok) return { mode: "recorded" };
    const s = await res.json();
    return s && s.mode === "live" ? s : { mode: "recorded" };
  } catch {
    return { mode: "recorded" };
  }
}

export async function readNoteLive(note) {
  const res = await fetch("/api/llm/extract", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ note }) });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
  return data;
}

export const MODE_LABEL = { live: "Live LLM", recorded: "Recorded run" };

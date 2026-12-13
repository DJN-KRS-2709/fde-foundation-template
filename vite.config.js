import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { extractLive, llmConfig, loadEnv, publicStatus } from "./scripts/llm.mjs";

// The note reader runs here, on your machine, so an API key in .env never reaches the browser.
// GET /api/llm/status tells the app whether it is a live or recorded run. POST /api/llm/extract reads one note.
// A static build (npm run build, Vercel) has no server, so the app uses the recorded run there.
function noteReader() {
  return {
    name: "claimpilot-note-reader",
    configureServer(server) {
      const cfg = () => llmConfig(loadEnv(server.config.root));
      server.middlewares.use("/api/llm/status", (req, res) => {
        res.setHeader("content-type", "application/json");
        res.end(JSON.stringify(publicStatus(cfg())));
      });
      server.middlewares.use("/api/llm/extract", (req, res) => {
        let body = "";
        req.on("data", (d) => (body += d));
        req.on("end", async () => {
          res.setHeader("content-type", "application/json");
          const c = cfg();
          if (req.method !== "POST" || !c) { res.statusCode = c ? 405 : 409; return res.end(JSON.stringify({ error: c ? "POST only" : "No API key set: recorded run" })); }
          try {
            const { note } = JSON.parse(body || "{}");
            res.end(JSON.stringify(await extractLive(c, String(note || "").slice(0, 2000))));
          } catch (e) {
            res.statusCode = 502; res.end(JSON.stringify({ error: String(e.message || e) }));
          }
        });
      });
    },
  };
}

// Zero config on Vercel: build command `npm run build`, output folder `dist`.
export default defineConfig({
  plugins: [react(), noteReader()],
  server: { port: 5173, open: false },
});

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Zero config on Vercel: build command `npm run build`, output folder `dist`.
export default defineConfig({
  plugins: [react()],
  server: { port: 5173, open: false },
});

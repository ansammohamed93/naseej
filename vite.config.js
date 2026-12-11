import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Pages serves docs/ at /naseej/, so the base has to match the repo name.
export default defineConfig({
  base: "/naseej/",
  plugins: [react()],
  build: { outDir: "docs", emptyOutDir: true },
});

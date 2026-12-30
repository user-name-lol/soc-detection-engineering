import path from "node:path";
import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  base: "/soc-detection-engineering/",
  plugins: [react()],
  resolve: {
    alias: { "@": path.resolve(projectRoot, "src") },
  },
  build: {
    outDir: "dist",
    emptyOutDir: true,
  },
});

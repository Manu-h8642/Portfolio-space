import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

// On GitHub Pages the site is served from /<repo-name>/; locally it is served from /.
const repoName = process.env.GITHUB_REPOSITORY?.split("/")[1];
const base = repoName && !repoName.endsWith(".github.io") ? `/${repoName}/` : "/";

export default defineConfig({
  plugins: [react()],

  base,

  resolve: {
    alias: {
      "@": path.resolve(__dirname, "client", "src"),
      "@assets": path.resolve(__dirname, "attached_assets"),
    },
  },

  root: path.resolve(__dirname, "client"),

  // Output to <repo>/dist (not client/dist) so the deploy workflow finds it.
  build: {
    outDir: path.resolve(__dirname, "dist"),
    emptyOutDir: true,
  },

  server: {
    port: 5000,
    host: "0.0.0.0",
    strictPort: true,
  },
});
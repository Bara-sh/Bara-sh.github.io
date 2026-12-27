import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// This repository is published as the user site https://bara-sh.github.io/,
// so production assets are served from the domain root.
export default defineConfig({
  base: "/",
  plugins: [react()],
});

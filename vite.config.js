import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base "./" makes the build work on any host or sub-path
// (Netlify, Vercel, GitHub Pages, S3, ...).
export default defineConfig({
  base: "./",
  plugins: [react()],
});

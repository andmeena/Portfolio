import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// "/Portfolio/" must match the GitHub repo name so assets load on GitHub Pages
export default defineConfig({ base: "/Portfolio/", plugins: [react()] });

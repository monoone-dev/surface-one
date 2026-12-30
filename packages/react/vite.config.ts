import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

import { soneLibConfig } from "../core/config/lib.ts";

// The shared library build (packages/core/config/lib.ts) with `react` external; every
// stylesheet — the shared component CSS from packages/angular plus the React-only rules
// — lands in dist/styles.css. Every module that uses state, effects or context keeps
// its `"use client"` line, so the components drop straight into Next.js server
// components.
export default defineConfig(
  soneLibConfig({
    url: import.meta.url,
    plugins: [react()],
    entries: { index: "index.ts" },
    external: [
      /^react($|\/)/,
      /^react-dom($|\/)/,
      // A real dependency: one copy per app, shared with the app's own UI SDK parts.
      /^@ui-sdk\//,
      // Syntax colours, loaded on demand: the same copy as the app's own, if it has one.
      /^highlight\.js\//,
      // The optional peers of the markdown viewer and the (live) editor.
      /^marked$/,
      /^dompurify$/,
      /^@codemirror\//,
      /^@lezer\//,
    ],
  }),
);

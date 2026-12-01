import { defineConfig } from "vite";

// One self-contained file for HACS. Only lit is bundled: everything it
// changes belongs to the user's own Home Assistant at runtime.
export default defineConfig({
  build: {
    outDir: "dist",
    emptyOutDir: true,
    lib: {
      entry: "./src/main.ts",
      name: "HomeCoreSwitches",
      formats: ["iife"],
      fileName: () => "homecore-switches.js",
    },
  },
});

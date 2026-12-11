import { defineConfig } from "vite";

export default defineConfig({
  build: {
    lib: {
      entry: "src/voice-widget.ts",
      formats: ["es"],
      fileName: () => "voice-widget.js",
    },
    outDir: "dist",
    emptyOutDir: false,
    rollupOptions: {
      output: {
        inlineDynamicImports: true,
      },
    },
  },
});

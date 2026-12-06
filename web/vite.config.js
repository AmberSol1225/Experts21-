import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// The browser bundle only imports src/. Server prompts live in server/ and are bundled
// into the Netlify Function, never into dist/.
export default defineConfig({
  plugins: [react()],
  build: { outDir: "dist", sourcemap: false },
});

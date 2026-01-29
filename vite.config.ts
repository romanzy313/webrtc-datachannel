import { resolve } from "path";
import { defineConfig } from "vite";

// https://vite.dev/guide/build
// https://vite-workshop.vercel.app/library-mode
export default defineConfig({
  build: {
    lib: {
      entry: resolve(__dirname, "src/index.ts"),
      name: "webrtc-datachannel",
      fileName: "index",
    },
  },
});

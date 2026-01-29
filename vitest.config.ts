import { defineConfig } from "vitest/config";

export default defineConfig({
  clearScreen: true,
  test: {
    include: ["src/**/*.test.ts"],
    // environment: "jsdom",
    // globals: true,
    // snapshotFormat: {
    //   printBasicPrototype: true,
    // },
    // coverage: {
    //   provider: "istanbul",
    //   include: ["**/src/**"],
    //   exclude: ["**/src/**.test.ts"],
    // },
    // poolOptions: {
    //   threads: {
    //     useAtomics: !!process.env['CI'],
    //   },
    //   forks: {
    //     execArgv: ['--expose-gc'],
    //   },
    // },
  },
});

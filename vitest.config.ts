import path from "path";
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    dir: "src",
    include: ["**/*.test.ts"],
    globals: true,
    setupFiles: ["./vitest.setup.ts"],
  },
  resolve: {
    alias: [
      { find: "@", replacement: path.resolve(__dirname, "src") },
      { find: "@/(.*)", replacement: path.resolve(__dirname, "src/$1") },
    ],
  },
});

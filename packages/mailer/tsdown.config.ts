import { defineConfig } from "tsdown";

export default defineConfig({
  entry: ["src/index.tsx"],
  outDir: "dist",
  sourcemap: true,
  dts: true,
  format: "esm",
  clean: true,
  unbundle: true,
});

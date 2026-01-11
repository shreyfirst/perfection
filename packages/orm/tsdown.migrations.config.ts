import { defineConfig } from "tsdown";

export default defineConfig({
  entry: ["src/migrations/*.ts"],
  outDir: "dist/migrations",
  format: "esm",
  fixedExtension: false,
  unbundle: true,
  dts: false,
  sourcemap: false,
  clean: true,
});

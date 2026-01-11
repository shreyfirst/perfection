import { defineConfig } from "tsdown";

export default defineConfig({
  entry: ["src/index.ts", "src/mikro-orm.config.ts", "src/entities/index.ts"],
  outDir: "dist",
  fixedExtension: false,
  sourcemap: true,
  dts: true,
  format: "esm",
  clean: true,
  unbundle: true,
});

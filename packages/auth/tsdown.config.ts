import { defineConfig } from "tsdown";

export default defineConfig({
  entry: ["src/auth.ts", "src/client.ts"],
  outDir: "dist",
  unbundle: true,
  dts: true,
  clean: true,
});

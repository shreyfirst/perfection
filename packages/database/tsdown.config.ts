import { defineConfig } from "tsdown";

export default defineConfig({
  entry: ["./src/migrate.ts"],
  dts: false,
  clean: true,
});

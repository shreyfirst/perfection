import { defineConfig } from "tsdown";

export default defineConfig({
  entry: ["./src/server.ts", "./src/client.ts", "./src/helpers/migrate.ts"],
  dts: true,
  unbundle: true,
  clean: true,
});

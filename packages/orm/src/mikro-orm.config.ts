import { Migrator } from "@mikro-orm/migrations";
import { defineConfig } from "@mikro-orm/postgresql";
import { $senv } from "@olive/env/server";
import { entityMap } from "./entities/index.js";

const isProd = process.env.NODE_ENV === "production";

export default defineConfig({
  entities: Object.values(entityMap),
  schema: "public",
  discovery: {
    disableDynamicFileAccess: true,
    requireEntitiesArray: true,
  },
  extensions: [Migrator],
  clientUrl: $senv.DATABASE_URL,
  pool: {
    min: 2,
    max: 10,
  },
  debug: !isProd,
  migrations: {
    pathTs: "src/migrations",
    path: "dist/migrations",
  },
  serialization: {
    forceObject: true,
  },
  ...(isProd ? {} : { logger: console.info.bind(console) }),
});

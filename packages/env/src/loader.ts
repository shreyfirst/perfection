import path from "node:path";
import { fileURLToPath } from "node:url";
import dotenvx from "@dotenvx/dotenvx";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// packages/env/src -> packages/env -> packages -> root
const rootDir = path.resolve(__dirname, "../../..");

/**
 * Load environment variables using dotenvx.
 * Auto-detects the monorepo root from the env package location.
 */
export function loadEnv() {
  const envFile = process.env.PUBLIC_OLIVE_ENV || "dev";

  dotenvx.config({
    path: path.join(rootDir, `.env.${envFile}`),
    envKeysFile: path.join(rootDir, ".env.keys"),
  });
}

// Auto-load on import
loadEnv();

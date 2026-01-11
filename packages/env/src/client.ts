import { createEnv } from "@t3-oss/env-core";
import { z } from "zod";

// run loadEnv from ./loader.ts
export const $cenv = createEnv({
  clientPrefix: "PUBLIC_",

  client: {
    PUBLIC_OLIVE_ENV: z.enum(["dev", "staging", "prod"]).default("dev"),
    // todo: remove templates
    PUBLIC_APP_NAME: z.string().min(1).optional(),

    PUBLIC_THEATER_HOST: z.string(),
    PUBLIC_CONTROLPLANE_HOST: z.string(),
  },

  runtimeEnv: import.meta.env,

  // Treat empty strings as undefined
  emptyStringAsUndefined: true,

  // Skip validation in CI/build environments if needed
  skipValidation:
    typeof process !== "undefined" &&
    process.env?.SKIP_ENV_VALIDATION === "true",
});

export type ClientEnv = typeof $cenv;

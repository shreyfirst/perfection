import { createEnv } from "@t3-oss/env-core";
import { z } from "zod";
import { loadEnv } from "./loader.js";

loadEnv();

export const $senv = createEnv({
  server: {
    // Database
    DATABASE_URL: z.string().url(),

    // Authentication secrets
    AUTH_SECRET: z.string().min(32),

    // Google OAuth
    GOOGLE_CLIENT_ID: z.string().min(1),
    GOOGLE_CLIENT_SECRET: z.string().min(1),

    // Email (Resend)
    RESEND_API_KEY: z.string().min(1),
    EMAIL_FROM: z.string().email(),

    BETTER_AUTH_SECRET: z.string().min(44).max(44),

    // Hosts (shared with client via PUBLIC_ prefix)
    PUBLIC_CONTROLPLANE_HOST: z.string().min(1),
    PUBLIC_THEATER_HOST: z.string().min(1),
  },

  runtimeEnv: process.env,

  // Treat empty strings as undefined (common with .env files)
  emptyStringAsUndefined: true,

  // Skip validation in CI/build environments if needed
  skipValidation: process.env.SKIP_ENV_VALIDATION === "true",
});

export type ServerEnv = typeof $senv;

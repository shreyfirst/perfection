/// <reference types="vite/client" />

import type { ClientEnv } from "./client";

declare global {
  interface ImportMetaEnv extends ClientEnv {}
}

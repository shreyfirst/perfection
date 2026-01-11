import { publicProc } from "./base";

export const health = publicProc.health.handler(() => {
  return {
    status: "ok" as const,
    timestamp: new Date().toISOString(),
    version: "1.0.1",
  };
});

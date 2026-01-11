import { contract } from "@olive/contracts";
import { implement } from "@orpc/server";
import type { RequestContext } from "../context/request-context";

const base = implement(contract).$context<RequestContext>();

export const publicProc = base;

export const authenticatedProc = base.use(async ({ context, next }) => {
  const session = await context.loadSession();
  await context.loadProfile(session);
  return next({ context });
});

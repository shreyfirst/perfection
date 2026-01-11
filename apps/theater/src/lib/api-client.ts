import { contract } from "@olive/contracts";
import { $cenv } from "@olive/env/client";
import { createORPCClient } from "@orpc/client";
import type { ContractRouterClient } from "@orpc/contract";
import type { JsonifiedClient } from "@orpc/openapi-client";
import { OpenAPILink } from "@orpc/openapi-client/fetch";
import { createTanstackQueryUtils } from "@orpc/tanstack-query";

const link = new OpenAPILink(contract, {
  url: `https://${$cenv.PUBLIC_CONTROLPLANE_HOST}/api`,
  fetch: (request, init) => {
    return globalThis.fetch(request, {
      ...init,
      credentials: "include",
    });
  },
});

const apiClient: JsonifiedClient<ContractRouterClient<typeof contract>> =
  createORPCClient(link);

export const api = createTanstackQueryUtils(apiClient);

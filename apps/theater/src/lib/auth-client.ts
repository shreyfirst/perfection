import { createClient } from "@olive/auth/client";
import { $cenv } from "@olive/env/client";

export const authClient = createClient(
  `https://${$cenv.PUBLIC_CONTROLPLANE_HOST}/api/auth`
);

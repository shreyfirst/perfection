import { publicProc } from "./procedures/base";
import { health } from "./procedures/health";
import { profiles } from "./procedures/users";

export const router = publicProc.router({
  health,
  profiles,
});

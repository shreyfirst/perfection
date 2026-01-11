/** biome-ignore-all lint/performance/noBarrelFile: Package entry point requires re-exports */
import type { EntityClass, EntityClassGroup } from "@mikro-orm/core";

export { CoreEntity } from "./core.entity.js";
export { Profile } from "./profile.entity.js";

import { CoreEntity } from "./core.entity.js";
import { Profile } from "./profile.entity.js";
/**
 * Entity map for explicit entity registration.
 * Add all entities here to be discovered by MikroORM.
 */
export type EntityMap = Record<
  string,
  EntityClass<unknown> | EntityClassGroup<unknown>
>;

export const entityMap = {
  CoreEntity,
  Profile,
} as const satisfies EntityMap;

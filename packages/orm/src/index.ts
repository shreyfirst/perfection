import { type EntityManager, MikroORM } from "@mikro-orm/postgresql";
import config from "./mikro-orm.config.js";

export type ORM = Awaited<ReturnType<typeof initORM>>;

let orm: MikroORM | null = null;

export async function initORM(): Promise<MikroORM> {
  if (orm) {
    return orm;
  }

  orm = await MikroORM.init(config);
  return orm;
}

export function getORM(): Promise<MikroORM> {
  if (!orm) {
    return initORM();
  }
  return Promise.resolve(orm);
}

export async function getEM(): Promise<EntityManager> {
  const instance = await getORM();
  return instance.em.fork();
}

export async function closeORM(): Promise<void> {
  if (orm) {
    await orm.close();
    orm = null;
  }
}

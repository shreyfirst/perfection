import { Profile } from "@olive/orm/entities";
import { authenticatedProc } from "./base";

export const profiles = {
  list: authenticatedProc.profiles.list.handler(async ({ context }) => {
    const profileList = await context.em.findAll(Profile);
    return profileList.map((p) => ({
      id: p.id,
      authUserId: p.authUserId,
      email: p.email,
      name: p.name,
      createdAt: p.createdAt.toISOString(),
      updatedAt: p.updatedAt.toISOString(),
    }));
  }),
};

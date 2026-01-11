import { auth } from "@olive/auth";
import type { ORM } from "@olive/orm";
import { Profile } from "@olive/orm/entities";
import { ORPCError } from "@orpc/server";

type Session = NonNullable<Awaited<ReturnType<typeof auth.api.getSession>>>;
type EntityManager = ReturnType<ORM["em"]["fork"]>;

export class RequestContext {
  readonly req: Request;
  readonly em: EntityManager;

  session: Session | null = null;
  profile: Profile | null = null;

  private _sessionLoaded = false;

  constructor(req: Request, em: EntityManager) {
    this.req = req;
    this.em = em;
  }

  async loadSession(): Promise<Session> {
    if (!this._sessionLoaded) {
      this.session = await auth.api.getSession({ headers: this.req.headers });
      this._sessionLoaded = true;
    }
    if (!this.session) {
      throw new ORPCError("UNAUTHORIZED", { message: "Not authenticated" });
    }
    return this.session;
  }

  async loadProfile(session: Session): Promise<Profile> {
    if (this.profile) {
      return this.profile;
    }

    this.profile = await this.em.findOne(Profile, {
      authUserId: session.user.id,
    });

    if (!this.profile) {
      throw new ORPCError("UNAUTHORIZED", { message: "Profile not found" });
    }
    return this.profile;
  }
}

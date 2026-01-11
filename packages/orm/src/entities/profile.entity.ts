import { Entity, Property, Unique } from "@mikro-orm/core";
import { CoreEntity } from "./core.entity.js";

@Entity({ tableName: "profile", schema: "public" })
export class Profile extends CoreEntity {
  constructor() {
    super("prf");
  }

  @Property({ type: "string" })
  @Unique()
  authUserId!: string;

  @Property({ type: "string" })
  email!: string;

  @Property({ type: "string" })
  name!: string;

  @Property({ type: "json", nullable: true })
  metadata?: Record<string, unknown>;
}

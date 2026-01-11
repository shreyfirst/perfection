import { Entity, PrimaryKey, Property } from "@mikro-orm/core";
import { ulid } from "ulid";

const createId = (prefix: string) => `${prefix}_${ulid().toLowerCase()}`;

@Entity({ abstract: true })
export abstract class CoreEntity {
  @PrimaryKey({ type: "string" })
  id: string;

  constructor(prefix: string) {
    this.id = createId(prefix);
  }

  @Property({ type: "Date", onCreate: () => new Date() })
  createdAt: Date = new Date();

  @Property({ type: "Date", onUpdate: () => new Date() })
  updatedAt: Date = new Date();

  @Property({ type: "Date", nullable: true })
  deletedAt: Date | null = null;
}

import { z } from "zod";

// Health check schema
export const HealthSchema = z.object({
  status: z.enum(["ok", "degraded", "down"]),
  timestamp: z.string().datetime(),
  version: z.string(),
});

export type Health = z.infer<typeof HealthSchema>;

// Profile schemas
export const ProfileSchema = z.object({
  id: z.string(),
  authUserId: z.string(),
  email: z.string().email(),
  name: z.string(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});

export const ProfileListSchema = z.array(ProfileSchema);

export type ProfileType = z.infer<typeof ProfileSchema>;

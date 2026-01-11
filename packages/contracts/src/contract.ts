import { oc } from "@orpc/contract";
import { HealthSchema, ProfileListSchema } from "./schemas";

// Root contract router
export const contract = {
  // Health check endpoint - GET /health
  health: oc
    .route({
      method: "GET",
      path: "/health",
      summary: "Health check",
      description: "Returns the health status of the API",
      tags: ["system"],
    })
    .output(HealthSchema),

  // Profile endpoints
  profiles: {
    list: oc
      .route({
        method: "GET",
        path: "/profiles",
        summary: "List profiles",
        tags: ["profiles"],
      })
      .output(ProfileListSchema),
  },
};

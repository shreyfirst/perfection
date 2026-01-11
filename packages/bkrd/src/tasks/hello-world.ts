import { z } from "zod";
import { createTask } from "../helpers/zodify.js";

export const helloWorld = createTask(
  z.object({
    name: z.string(),
  }),
  (payload, _helpers) => {
    console.log(`Hello ${payload.name}!`);
  }
);

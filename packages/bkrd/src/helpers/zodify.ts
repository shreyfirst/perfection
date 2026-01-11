import type { JobHelpers, TaskList } from "graphile-worker";
import type { z } from "zod";

type TaskFunction<T> = (
  payload: T,
  helpers: JobHelpers
) => void | Promise<void>;

export interface Task<TSchema extends z.ZodType> {
  schema: TSchema;
  run: TaskFunction<z.infer<TSchema>>;
}

export function createTask<TSchema extends z.ZodType>(
  schema: TSchema,
  run: TaskFunction<z.infer<TSchema>>
): Task<TSchema> {
  return { schema, run };
}

type Tasks = Record<string, Task<z.ZodType>>;

export function getTaskList<T extends Tasks>(tasks: T): TaskList {
  const taskList: TaskList = {};
  for (const [name, task] of Object.entries(tasks)) {
    taskList[name] = (payload, helpers) => {
      const parsed = task.schema.parse(payload);
      return task.run(parsed, helpers);
    };
  }
  return taskList;
}

export type TaskPayloads<T extends Record<string, Task<z.ZodType>>> = {
  [K in keyof T]: T[K] extends Task<infer S> ? z.infer<S> : never;
};

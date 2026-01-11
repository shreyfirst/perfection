import type { TaskSpec } from "graphile-worker";
import { makeWorkerUtils } from "graphile-worker";
import preset from "./config.js";
import type { TaskPayloads } from "./helpers/zodify.js";
import { tasks } from "./tasks/index.js";

let workerUtils: Awaited<ReturnType<typeof makeWorkerUtils>> | null = null;

async function getWorkerUtils() {
  if (!workerUtils) {
    workerUtils = await makeWorkerUtils({ preset });
  }
  return workerUtils;
}

export async function addJob<K extends keyof typeof tasks & string>(
  taskName: K,
  payload: TaskPayloads<typeof tasks>[K],
  options?: TaskSpec
) {
  const utils = await getWorkerUtils();
  const task = tasks[taskName];
  const parsed = task.schema.parse(payload);
  return utils.addJob(taskName, parsed as never, options);
}

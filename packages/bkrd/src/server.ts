import { run } from "graphile-worker";
import preset from "./config.js";
import { getTaskList } from "./helpers/zodify.js";
import { tasks } from "./tasks/index.js";

export async function server() {
  const runner = await run({
    preset,
    taskList: getTaskList(tasks),
  });
  await runner.promise;
}

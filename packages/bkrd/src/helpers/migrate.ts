import { makeWorkerUtils } from "graphile-worker";
import preset from "../config.js";

async function getWorkerUtils() {
  return await makeWorkerUtils({ preset });
}

async function migrate() {
  const workerUtils = await getWorkerUtils();
  await workerUtils.migrate();

  return;
}

migrate().catch((err) => {
  console.error(err);
  process.exit(1);
});

import { $senv } from "@olive/env/server";
import { WorkerPreset } from "graphile-worker";

const preset: GraphileConfig.Preset = {
  extends: [WorkerPreset],
  worker: {
    connectionString: $senv.DATABASE_URL,
    maxPoolSize: 20,
    schema: "bkrd",
    concurrentJobs: 20,
    crontabFile: "",
  },
};

export default preset;

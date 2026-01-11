import { server } from "@olive/bkrd/server";

server().catch((err) => {
  console.error(err);
  process.exit(1);
});

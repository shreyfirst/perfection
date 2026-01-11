import "@olive/env/loader";
import { auth } from "@olive/auth";
import { $senv } from "@olive/env/server";
import { closeORM, initORM, type ORM } from "@olive/orm";
import { OpenAPIHandler } from "@orpc/openapi/fetch";
import { OpenAPIReferencePlugin } from "@orpc/openapi/plugins";
import { onError } from "@orpc/server";
import { CORSPlugin } from "@orpc/server/plugins";
import { ZodSmartCoercionPlugin, ZodToJsonSchemaConverter } from "@orpc/zod";
import { H3, handleCors, serve } from "h3";
import { RequestContext } from "./context/request-context";
import { router } from "./router";

const orpcHandler = new OpenAPIHandler(router, {
  plugins: [
    new CORSPlugin({
      origin: [`https://${$senv.PUBLIC_THEATER_HOST}`],
      credentials: true,
    }),
    new ZodSmartCoercionPlugin(),
    new OpenAPIReferencePlugin({
      schemaConverters: [new ZodToJsonSchemaConverter()],
      specGenerateOptions: {
        info: {
          title: "Olive Controlplane API",
          version: "1.0.0",
          description: "Controlplane API for Olive",
        },
      },
    }),
  ],
  interceptors: [
    onError((error) => {
      console.error(error);
    }),
  ],
});

function createApp(orm: ORM) {
  return new H3()
    .all("/api/auth/**", (event) => {
      const corsRes = handleCors(event, {
        origin: [`https://${$senv.PUBLIC_THEATER_HOST}`],
        credentials: true,
      });
      if (corsRes) {
        return corsRes;
      }
      return auth.handler(event.req);
    })
    .all("/api/**", async (event) => {
      const context = new RequestContext(event.req, orm.em.fork());
      const { matched, response } = await orpcHandler.handle(event.req, {
        prefix: "/api",
        context,
      });
      if (matched) {
        return response;
      }
      return new Response("Not found", { status: 404 });
    });
}

async function start() {
  const orm = await initORM();
  console.log("ORM initialized");

  const app = createApp(orm);

  const port = Number(process.env.PORT) || 3001;
  serve(app, { port });
  console.log(`Controlplane listening on http://localhost:${port}`);
  console.log(`API docs available at http://localhost:${port}/api`);
  console.log(`OpenAPI spec at http://localhost:${port}/api/spec.json`);
}

process.on("SIGTERM", async () => {
  console.log("Shutting down...");
  await closeORM();
  process.exit(0);
});

start().catch(console.error);

import { serve } from "@hono/node-server";
import { serveStatic } from "@hono/node-server/serve-static";
import { Hono } from "hono";
import { compress } from "hono/compress";
import app from "./app";

const server = new Hono();
server.use(compress());
server.use(serveStatic({ root: "./dist/client" }));
server.route("/", app);

serve({ fetch: server.fetch, port: Number(process.env.PORT) || 3000 }, ({ port }) => {
  console.log(`Listening on http://localhost:${port}`);
});

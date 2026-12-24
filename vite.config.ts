import { getRequestListener } from "@hono/node-server";
import react from "@vitejs/plugin-react";
import vike from "vike/plugin";
import { defineConfig, type Plugin } from "vite";

// `npm run dev` answers /api from server/app.ts, on the same address as the pages, as `npm start` does.
const api: Plugin = {
  name: "api",
  configureServer(vite) {
    vite.middlewares.use(async (req, res, next) => {
      if (!req.url?.startsWith("/api/")) return next();
      try {
        // Loaded on every call, so a change to the API works without a restart.
        const { default: app } = await vite.ssrLoadModule("/server/app.ts");
        await getRequestListener(app.fetch)(req, res);
      } catch (error) {
        next(error);
      }
    });
  },
};

export default defineConfig({ plugins: [api, vike(), react()] });

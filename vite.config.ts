import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

function localExplainApiPlugin(): Plugin {
  return {
    name: "local-explain-api",
    configureServer(server) {
      const env = loadEnv(server.config.mode, process.cwd(), "");
      for (const key of [
        "OPENROUTER_API_KEY",
        "OPENROUTER_MODEL",
        "OPENROUTER_SITE_URL",
        "GEMINI_API_KEY",
        "OPENAI_API_KEY",
        "AI_BASE_URL",
        "AI_MODEL",
      ]) {
        if (env[key] && !process.env[key]) {
          process.env[key] = env[key];
        }
      }

      server.middlewares.use("/api/explain", async (req, res, next) => {
        if (req.url && req.url !== "/" && req.url !== "") {
          return next();
        }

        try {
          const chunks: Buffer[] = [];
          for await (const chunk of req) {
            chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
          }
          const rawBody = Buffer.concat(chunks).toString("utf8");
          const mod = await server.ssrLoadModule("/api/explain.ts");
          const handler = mod.default as (
            apiReq: {
              method?: string;
              body?: unknown;
              headers?: Record<string, string | string[] | undefined>;
              socket?: { remoteAddress?: string };
            },
            apiRes: {
              status: (code: number) => unknown;
              json: (payload: unknown) => void;
              setHeader?: (name: string, value: string) => void;
            }
          ) => Promise<void>;

          let statusCode = 200;
          const apiRes = {
            setHeader(name: string, value: string) {
              res.setHeader(name, value);
            },
            status(code: number) {
              statusCode = code;
              return apiRes;
            },
            json(payload: unknown) {
              res.statusCode = statusCode;
              res.setHeader("Content-Type", "application/json");
              res.end(JSON.stringify(payload));
            },
          };

          await handler(
            {
              method: req.method,
              body: rawBody,
              headers: req.headers,
              socket: req.socket,
            },
            apiRes
          );
        } catch {
          res.statusCode = 500;
          res.setHeader("Content-Type", "application/json");
          res.end(JSON.stringify({ error: "Local /api/explain error" }));
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), localExplainApiPlugin()],
});

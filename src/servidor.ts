// Local HTTP server: 127.0.0.1 only, node:http, zero dependencies.
import { createServer, type Server } from "node:http";
import { planSalt, demoInput, type SaltInput } from "./core.ts";
import { PAGINA } from "./pagina.ts";

export const PORT = 19810;

export function criarServidor(port: number): Server {
  const server = createServer((req, res) => {
    const send = (code: number, type: string, body: string): void => {
      res.writeHead(code, { "Content-Type": type });
      res.end(body);
    };
    const json = (code: number, obj: unknown): void =>
      send(code, "application/json; charset=utf-8", JSON.stringify(obj));
    if (req.method === "GET" && req.url === "/") {
      send(200, "text/html; charset=utf-8", PAGINA);
    } else if (req.method === "GET" && req.url === "/api/health") {
      const addr = server.address();
      const actual = typeof addr === "object" && addr ? addr.port : port;
      json(200, { ok: true, agente: "ara1981", porta: actual });
    } else if (req.method === "GET" && req.url === "/api/demo") {
      json(200, planSalt(demoInput()));
    } else if (req.method === "POST" && req.url === "/api/salt") {
      let body = "";
      req.on("data", (chunk) => { body += chunk; });
      req.on("end", () => {
        try {
          json(200, planSalt(JSON.parse(body || "{}") as SaltInput));
        } catch (err) {
          json(400, { error: String(err instanceof Error ? err.message : err) });
        }
      });
    } else {
      json(404, { error: "not found" });
    }
  });
  return server;
}

export function serve(): void {
  const port = Number(process.env.ARA_PORT || PORT);
  const server = criarServidor(port);
  server.listen(port, "127.0.0.1", () => {
    const addr = server.address();
    const actual = typeof addr === "object" && addr ? addr.port : port;
    console.log("ara1981 http://127.0.0.1:" + actual);
  });
}

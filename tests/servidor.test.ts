import { test } from "node:test";
import assert from "node:assert/strict";
import { criarServidor } from "../src/servidor.ts";

test("health, demo and post", async () => {
  const server = criarServidor(0);
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address();
  const port = typeof addr === "object" && addr ? addr.port : 0;
  try {
    const health = await (await fetch(`http://127.0.0.1:${port}/api/health`)).json() as any;
    assert.equal(health.ok, true);
    assert.equal(health.agente, "ara1981");
    assert.equal(health.porta, port);
    const demo = await (await fetch(`http://127.0.0.1:${port}/api/demo`)).json() as any;
    assert.equal(demo.salt_g, 40);
    const post = await fetch(`http://127.0.0.1:${port}/api/salt`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ dish: "dough", weight_g: 1000, salt_type: "fine_table", timing: "start", target_pct: 0 }),
    });
    assert.equal(post.status, 200);
    assert.equal(((await post.json()) as any).salt_g, 20);
    const bad = await fetch(`http://127.0.0.1:${port}/api/salt`, {
      method: "POST", headers: { "Content-Type": "application/json" }, body: "{}",
    });
    assert.equal(bad.status, 400);
    const pageRes = await fetch(`http://127.0.0.1:${port}/`);
    assert.equal(pageRes.status, 200);
    assert.ok((await pageRes.text()).includes("Salt and Seasoning Lab"));
  } finally {
    server.close();
  }
});

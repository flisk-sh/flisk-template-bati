// Starts the built app the way a host does (`npm start` with PORT set) and uses it over HTTP.
// Run `npm run build` first.
import assert from "node:assert/strict";
import { spawn, spawnSync } from "node:child_process";
import { once } from "node:events";
import { createServer } from "node:net";
import { after, before, test } from "node:test";

const windows = process.platform === "win32";
let app;
let origin;

async function freePort() {
  const server = createServer().listen(0, "127.0.0.1");
  await once(server, "listening");
  const { port } = server.address();
  server.close();
  await once(server, "close");
  return port;
}

before(async () => {
  const port = await freePort();
  origin = `http://127.0.0.1:${port}`;
  // Its own process group, so that stopping it also stops the server that npm started.
  app = spawn("npm", ["start"], {
    env: { ...process.env, PORT: String(port) },
    stdio: "inherit",
    detached: !windows,
    shell: windows,
  });
  for (let i = 0; i < 60; i++) {
    if (app.exitCode !== null) throw new Error(`npm start ended with code ${app.exitCode}`);
    const up = await fetch(origin).then((r) => r.ok, () => false);
    if (up) return;
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
  throw new Error("the app did not answer within 30 seconds");
});

after(() => {
  if (app?.exitCode !== null) return;
  if (windows) spawnSync("taskkill", ["/pid", String(app.pid), "/T", "/F"]);
  else process.kill(-app.pid, "SIGTERM");
});

const send = (method, body) =>
  fetch(`${origin}/api/todos`, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });

test("a to-do that is added and ticked shows on the page", async () => {
  const added = await send("POST", { text: "  Water the plants " });
  assert.equal(added.status, 201);
  const todo = await added.json();
  assert.equal(todo.text, "Water the plants");
  assert.equal(todo.done, false);

  const ticked = await send("PATCH", { id: todo.id, done: true });
  assert.equal((await ticked.json()).done, true);

  const list = await (await fetch(`${origin}/api/todos`)).json();
  assert.deepEqual(list.at(-1), { ...todo, done: true });
  assert.match(await (await fetch(origin)).text(), /Water the plants/);
});

test("the API refuses bad input", async () => {
  assert.equal((await send("POST", { text: " " })).status, 400);
  assert.equal((await send("POST", { text: "x".repeat(201) })).status, 400);
  assert.equal((await send("POST", null)).status, 400);
  assert.equal((await send("POST", { text: "x".repeat(20_000) })).status, 413);
  assert.equal((await send("PATCH", { id: "1", done: true })).status, 400);
  assert.equal((await send("PATCH", { id: 999999, done: true })).status, 404);
});

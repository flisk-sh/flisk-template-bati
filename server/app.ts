import { Hono } from "hono";
import { bodyLimit } from "hono/body-limit";
import { renderPage } from "vike/server";
import { addTodo, listTodos, setDone } from "./todos";

const app = new Hono();

const readBody = async (request: Request): Promise<Record<string, unknown>> => {
  const body: unknown = await request.json().catch(() => null);
  return body && typeof body === "object" ? (body as Record<string, unknown>) : {};
};

// Without a limit one huge request could fill the memory.
app.use("/api/*", bodyLimit({ maxSize: 10_000, onError: (c) => c.json({ error: "too large" }, 413) }));

app.get("/api/todos", (c) => c.json(listTodos()));

app.post("/api/todos", async (c) => {
  const { text } = await readBody(c.req.raw);
  if (typeof text !== "string" || !text.trim() || text.length > 200) {
    return c.json({ error: "text must be 1 to 200 characters" }, 400);
  }
  return c.json(addTodo(text.trim()), 201);
});

app.patch("/api/todos", async (c) => {
  const { id, done } = await readBody(c.req.raw);
  if (typeof id !== "number" || typeof done !== "boolean") {
    return c.json({ error: "id must be a number and done must be true or false" }, 400);
  }
  const todo = setDone(id, done);
  return todo ? c.json(todo) : c.json({ error: "no such todo" }, 404);
});

// An API address that does not exist is an error for the caller, not a page.
app.all("/api/*", (c) => c.json({ error: "not found" }, 404));

// Everything else is a page in pages/.
app.get("*", async (c) => {
  const { httpResponse } = await renderPage({ urlOriginal: c.req.url, headersOriginal: c.req.raw.headers });
  return new Response(httpResponse.getReadableWebStream(), {
    status: httpResponse.statusCode,
    headers: httpResponse.headers,
  });
});

export default app;

import { type FormEvent, useState } from "react";
import type { Todo } from "../../server/todos";

async function send(method: "POST" | "PATCH", body: object): Promise<Todo> {
  const response = await fetch("/api/todos", {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!response.ok) throw new Error(`The server answered ${response.status}`);
  return response.json();
}

export function Todos({ initial }: { initial: Todo[] }) {
  const [todos, setTodos] = useState(initial);
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  async function save(action: () => Promise<void>) {
    try {
      setError("");
      await action();
    } catch {
      setError("That was not saved. Check that the server is running, then try again.");
    }
  }

  function add(event: FormEvent) {
    event.preventDefault();
    if (!text.trim()) return;
    void save(async () => {
      const todo = await send("POST", { text });
      setTodos((list) => [...list, todo]);
      setText("");
    });
  }

  const toggle = (todo: Todo) =>
    save(async () => {
      const saved = await send("PATCH", { id: todo.id, done: !todo.done });
      setTodos((list) => list.map((t) => (t.id === saved.id ? saved : t)));
    });

  return (
    <section aria-label="To-do list">
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <label>
              <input type="checkbox" checked={todo.done} onChange={() => toggle(todo)} />
              <span className={todo.done ? "done" : undefined}>{todo.text}</span>
            </label>
          </li>
        ))}
      </ul>
      <form onSubmit={add}>
        <input
          aria-label="New to-do"
          placeholder="What is next?"
          maxLength={200}
          value={text}
          onChange={(event) => setText(event.target.value)}
        />
        <button type="submit">Add</button>
      </form>
      {error && <p role="alert">{error}</p>}
    </section>
  );
}

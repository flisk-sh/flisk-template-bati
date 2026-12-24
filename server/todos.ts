export type Todo = { id: number; text: string; done: boolean };

// Kept in memory: the list starts again when the server restarts.
// Replace these functions with calls to your database when you need to keep it.
type Store = { todos: Todo[]; nextId: number };
const shared = globalThis as unknown as { todoStore?: Store };
const store = (shared.todoStore ??= {
  todos: [
    { id: 1, text: "Run this app on my computer", done: true },
    { id: 2, text: "Change pages/index/+Page.tsx", done: false },
    { id: 3, text: "Deploy it and send someone the link", done: false },
  ],
  nextId: 4,
});

const MAX_TODOS = 100;

export const listTodos = (): Todo[] => store.todos;

export function addTodo(text: string): Todo {
  const todo = { id: store.nextId++, text, done: false };
  store.todos = [...store.todos, todo].slice(-MAX_TODOS);
  return todo;
}

export function setDone(id: number, done: boolean): Todo | null {
  const todo = store.todos.find((t) => t.id === id);
  if (!todo) return null;
  todo.done = done;
  return todo;
}

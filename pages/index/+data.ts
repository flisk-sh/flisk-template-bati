import { listTodos } from "../../server/todos";

// Runs on the server for every visit; the page reads it with useData().
export const data = () => ({ todos: listTodos() });

export type Data = ReturnType<typeof data>;

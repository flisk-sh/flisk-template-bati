import { useData } from "vike-react/useData";
import type { Data } from "./+data";
import { Todos } from "./Todos";

export default function Page() {
  const { todos } = useData<Data>();
  return (
    <>
      <h1>My React app</h1>
      <p>
        This list is rendered on the server and changed through <code>/api/todos</code>. Edit{" "}
        <code>pages/index/+Page.tsx</code> to make the page yours.
      </p>
      <Todos initial={todos} />
    </>
  );
}

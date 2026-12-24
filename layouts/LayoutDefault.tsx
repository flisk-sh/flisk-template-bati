import "./style.css";
import type { ReactNode } from "react";

export default function LayoutDefault({ children }: { children: ReactNode }) {
  return <main>{children}</main>;
}

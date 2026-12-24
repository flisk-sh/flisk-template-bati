import type { Config } from "vike/types";
import vikeReact from "vike-react/config";
import Layout from "../layouts/LayoutDefault";

export default {
  Layout,
  title: "My React app",
  description: "A React starter with an API on the same address",
  extends: vikeReact,
} satisfies Config;

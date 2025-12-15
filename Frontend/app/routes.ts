import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("about", "routes/about.tsx"),
  route("contact", "routes/contact.tsx"),
  route("confirm", "routes/confirm.tsx"),
  route("process", "routes/process.tsx"),
] satisfies RouteConfig;

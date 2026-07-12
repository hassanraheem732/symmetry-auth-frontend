import { type RouteConfig, index, route, layout } from "@react-router/dev/routes";

export default [
  index("routes/landing.tsx"),
  route("login", "routes/login.tsx"),
  route("register", "routes/register.tsx"),
  route("oauth-callback", "routes/oauth-callback.tsx"),
  
  layout("routes/dashboard-layout.tsx", [
    route("dashboard", "routes/dashboard.tsx"),
    route("products", "routes/products.tsx"),
    route("products/new", "routes/product-new.tsx"),
    route("products/:id", "routes/product-detail.tsx"),
    route("products/:id/edit", "routes/product-edit.tsx"),
    route("admin", "routes/admin.tsx"),
    route("graphql-demo", "routes/graphql-demo.tsx"),
  ]),
] satisfies RouteConfig;
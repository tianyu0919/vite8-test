import { createRoot } from "react-dom/client";
import "./index.css";

import { createBrowserRouter, RouterProvider } from "react-router";
import { HeroUIProvider, ToastProvider } from "@heroui/react";
import { routes } from "./routes.tsx";

// 创建路由配置
const router = createBrowserRouter(routes);

createRoot(document.getElementById("root")!).render(
  <HeroUIProvider>
    <ToastProvider placement="top-center" />
    <RouterProvider router={router} />
  </HeroUIProvider>
);

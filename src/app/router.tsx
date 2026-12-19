import { lazy, Suspense } from "react";
import type { ComponentType } from "react";
import { createBrowserRouter } from "react-router";

import { AppLayout } from "@/layout/app-layout";
import { PageSkeleton } from "@/ui/skeleton";

function lazyPage(loader: () => Promise<{ default: ComponentType }>) {
  const Comp = lazy(loader);
  return (
    <Suspense fallback={<PageSkeleton />}>
      <Comp />
    </Suspense>
  );
}

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      { index: true, element: lazyPage(() => import("@/features/home")) },
      { path: "about", element: lazyPage(() => import("@/features/about")) },
      {
        path: "contact",
        element: lazyPage(() => import("@/features/contact")),
      },
      { path: "experience", element: lazyPage(() => import("@/features/about")) },
      { path: "capabilities", element: lazyPage(() => import("@/features/about")) },
      { path: "lab", element: lazyPage(() => import("@/features/about")) },
      { path: "*", element: lazyPage(() => import("@/features/not-found")) },
    ],
  },
]);
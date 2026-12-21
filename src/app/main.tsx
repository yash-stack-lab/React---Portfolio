import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";

import "./index.css";
import { router } from "./router";
import { ContentProvider } from "@/content/contentStore";

const redirect = sessionStorage.getItem("yk:redirect");
if (redirect) {
  sessionStorage.removeItem("yk:redirect");
  history.replaceState(null, "", redirect);
}

const rootEl = document.getElementById("root");
if (!rootEl) throw new Error("Root element #root not found");

createRoot(rootEl).render(
  <StrictMode>
    <Analytics />
    <SpeedInsights />
    <ContentProvider>
      <RouterProvider router={router} />
    </ContentProvider>
  </StrictMode>,
);
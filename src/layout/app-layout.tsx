import { Outlet, ScrollRestoration } from "react-router";

import { BackToTop } from "@/layout/back-to-top";
import { Breadcrumb } from "@/layout/breadcrumb";
import { Footer } from "@/layout/footer";
import { Header } from "@/layout/header";

export function AppLayout() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:bg-[var(--ui-surface)] focus:px-4 focus:py-2 focus:text-[var(--ui-ink)]"
      >
        Skip to content
      </a>
      <Header />
      <main id="main-content">
        <Breadcrumb />
        <Outlet />
      </main>
      <Footer />
      <BackToTop />
      <ScrollRestoration />
    </>
  );
}
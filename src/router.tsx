import { PUBLIC_PAGES } from "./pages/page-registry";

export const routers = [
  // Public pages in French ("/...") and English ("/en/..."), see src/lib/routes.ts.
  ...PUBLIC_PAGES.map((page) => ({
    path: page.path,
    name: `${page.key}-${page.lang}`,
    element: page.element,
  })),
  {
    path: "/admin",
    name: "admin",
    // Loaded on demand: visitors of the public pages never download it.
    lazy: () => import("./pages/Admin").then((m) => ({ Component: m.default })),
  },
  /* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */
  {
    path: "*",
    name: "404",
    lazy: () => import("./pages/NotFound").then((m) => ({ Component: m.default })),
  },
];

declare global {
  interface Window {
    __routers__: typeof routers;
  }
}

window.__routers__ = routers;

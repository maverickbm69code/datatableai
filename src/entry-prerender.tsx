// Uniquement au build : produit le HTML de chaque page publique pour les robots qui n'exécutent pas JavaScript.
// Jamais importé par le code du navigateur.
import type { ComponentType } from "react";
import { renderToString } from "react-dom/server";

import { AppView } from "@/App";
import { setServerPath } from "@/lib/router";
import BelowFold from "@/pages/below-fold";
import Confidentialite from "@/pages/confidentialite";
import Home from "@/pages/home";
import Mentions from "@/pages/mentions-legales";
import SeoRoute from "@/pages/seo-route";
import Securite from "@/pages/securite";

export function renderPage(path: string): string {
  setServerPath(path);
  const key = path.length > 1 ? path.replace(/\/$/, "") : path;
  const fixed: Record<string, ComponentType> = {
    "/": () => <Home below={BelowFold} />,
    "/securite": Securite,
    "/mentions-legales": Mentions,
    "/confidentialite": Confidentialite,
  };
  const Page = fixed[key] ?? (() => <SeoRoute pathname={path} />);
  return renderToString(<AppView Page={Page} />);
}

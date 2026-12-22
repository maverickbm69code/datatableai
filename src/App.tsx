import { LazyMotion, MotionConfig } from "framer-motion";
import { Component, Suspense, lazy, useEffect, type ComponentType, type ReactNode } from "react";

import { Announce } from "@/components/site/announce";
import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { useLocation } from "@/lib/router";
import Home from "@/pages/home";

const Securite = lazy(() => import("@/pages/securite"));
const Mentions = lazy(() => import("@/pages/mentions-legales"));
const Confidentialite = lazy(() => import("@/pages/confidentialite"));
const NotFound = lazy(() => import("@/pages/not-found"));
const SeoRouteLazy = lazy(() => import("@/pages/seo-route"));

const ROUTES: Record<string, ComponentType> = {
  "/": Home,
  "/securite": Securite,
  "/mentions-legales": Mentions,
  "/confidentialite": Confidentialite,
};

const loadMotion = () => import("@/lib/motion-features").then((module) => module.default);

/** Remonte en haut à chaque changement de page, ou va à l'ancre demandée (même si la section charge après). */
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }
    let frame = 0;
    const started = performance.now();
    const attempt = () => {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (target) {
        target.scrollIntoView();
        return;
      }
      if (performance.now() - started < 3000) frame = requestAnimationFrame(attempt);
    };
    attempt();
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash]);
  return null;
}

class Boundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div className="shell py-24 text-center">
        <h1 className="font-display text-3xl font-bold">Un problème est survenu.</h1>
        <p className="mt-3 text-muted">Rechargez la page. Si cela continue, appelez-nous au 06 95 99 26 62.</p>
        <button className="mt-6 rounded-md bg-indigo px-6 py-3 font-semibold text-white" onClick={() => window.location.reload()}>
          Recharger
        </button>
      </div>
    );
  }
}

/** Habillage commun (en-tête, pied de page, mouvement) : identique dans le navigateur et dans le prérendu HTML. */
export function AppView({ Page }: { Page: ComponentType }) {
  return (
    <Boundary>
      <MotionConfig reducedMotion="user">
        <LazyMotion features={loadMotion}>
          <ScrollManager />
          <Announce />
          <Header />
          <main id="contenu-principal" tabIndex={-1} className="outline-none">
            <Suspense fallback={<div className="min-h-[100vh]" />}>
              <Page />
            </Suspense>
          </main>
          <Footer />
        </LazyMotion>
      </MotionConfig>
    </Boundary>
  );
}

/** Les analyses (/services/...) et les guides (/blog/...) sont servis par un seul morceau de code. */
export const isSeoArea = (key: string) => key === "/services" || key.startsWith("/services/") || key === "/blog" || key.startsWith("/blog/");

function SeoPage() {
  const { pathname } = useLocation();
  return <SeoRouteLazy pathname={pathname} />;
}

export default function App() {
  const { pathname } = useLocation();
  const key = pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname;
  const Page = ROUTES[key] ?? (isSeoArea(key) ? SeoPage : NotFound);
  return <AppView Page={Page} />;
}

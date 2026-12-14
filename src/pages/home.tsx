import { Suspense, lazy, type ComponentType } from "react";

import { Hero } from "@/components/site/hero";
import { References } from "@/components/site/references";
import { StickyCta } from "@/components/site/sticky-cta";
import { usePageMeta } from "@/lib/use-page-meta";

const BelowFold = lazy(() => import("@/pages/below-fold"));

export default function Home({ below: Below = BelowFold }: { below?: ComponentType } = {}) {
  usePageMeta({
    title: "DaTable | Logiciel IA de pilotage pour restaurants",
    description:
      "Pilotez votre restaurant avec DaTable : analyse des ventes, suivi des marges, food cost et intelligence artificielle pour améliorer votre rentabilité.",
    path: "/",
  });
  return (
    <>
      <Hero />
      <References />
      <Suspense fallback={<div className="min-h-[100vh]" aria-hidden="true" />}>
        <Below />
        <StickyCta />
      </Suspense>
    </>
  );
}

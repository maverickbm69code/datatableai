import { Suspense, lazy } from "react";

import { Hero } from "@/components/site/hero";
import { References } from "@/components/site/references";
import { StickyCta } from "@/components/site/sticky-cta";
import { usePageMeta } from "@/lib/use-page-meta";

const BelowFold = lazy(() => import("@/pages/below-fold"));

export default function Home() {
  usePageMeta({
    title: "DaTable | Le copilote 360 conçu pour les restaurateurs",
    description:
      "Le copilote 360 conçu pour les restaurateurs : intelligence artificielle, analyse de données et expertise métier pour piloter votre rentabilité. Analyse gratuite.",
    path: "/",
  });
  return (
    <>
      <Hero />
      <References />
      <Suspense fallback={<div className="min-h-[100vh]" aria-hidden="true" />}>
        <BelowFold />
        <StickyCta />
      </Suspense>
    </>
  );
}

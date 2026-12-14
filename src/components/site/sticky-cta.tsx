import { useEffect, useState } from "react";

import { CTA_LABEL } from "@/components/site/header";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** Barre d'action fixe en bas sur téléphone : visible après le hero, masquée devant le formulaire. */
export function StickyCta() {
  const [pastHero, setPastHero] = useState(false);
  const [onForm, setOnForm] = useState(false);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > 560);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const form = document.getElementById("analyse");
    let observer: IntersectionObserver | undefined;
    if (form) {
      observer = new IntersectionObserver(([entry]) => setOnForm(entry.isIntersecting), { threshold: 0.25 });
      observer.observe(form);
    }
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer?.disconnect();
    };
  }, []);

  const visible = pastHero && !onForm;
  return (
    <div
      aria-hidden={!visible}
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 border-t border-navy/10 bg-cream/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur transition-transform duration-300 md:hidden",
        visible ? "translate-y-0" : "translate-y-full",
      )}
    >
      <ButtonLink href="#analyse" tabIndex={visible ? 0 : -1} className="w-full">
        {CTA_LABEL}
      </ButtonLink>
    </div>
  );
}

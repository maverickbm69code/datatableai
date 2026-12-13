import { useEffect, useState } from "react";

import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { useCopy } from "@/lib/i18n";

const BOOKING_URL = "https://agenda.yuply.fr/datable/decouverte?integration=1";
const POPUP_DELAY_MS = 20_000;
const POPUP_SEEN_KEY = "datable-booking-popup-seen";

const COPY = {
  fr: {
    eyebrow: "Rendez-vous",
    title: "Réservez un appel découverte.",
    body: "Choisissez le créneau qui vous arrange : on regarde ensemble ce que vos ventes peuvent vous apprendre.",
    iframeTitle: "Prendre rendez-vous avec DaTable",
    popupTitle: "On en parle de vive voix ?",
    popupBody: "Réservez un appel découverte gratuit, au créneau qui vous arrange.",
  },
  en: {
    eyebrow: "Book a call",
    title: "Book a discovery call.",
    body: "Pick a time that suits you: we'll look together at what your sales can tell you.",
    iframeTitle: "Book a call with DaTable",
    popupTitle: "Shall we talk it through?",
    popupBody: "Book a free discovery call at a time that suits you.",
  },
};

function BookingFrame({ title, className }: { title: string; className?: string }) {
  return (
    <iframe
      src={BOOKING_URL}
      title={title}
      loading="lazy"
      className={className}
      style={{ width: "100%", height: 700, maxHeight: "90vh", border: 0, borderRadius: 16 }}
    />
  );
}

export function BookingSection() {
  const t = useCopy(COPY);
  return (
    <section id="rendez-vous" className="scroll-mt-24 py-16 md:py-24">
      <div className="shell">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} description={t.body} align="center" />
        <Reveal delay={0.16} y={12} className="mx-auto mt-10 max-w-[56rem]">
          <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
            <BookingFrame title={t.iframeTitle} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/** Opens the booking calendar once per visit, 20 seconds after the page loads. */
export function BookingPopup() {
  const t = useCopy(COPY);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(POPUP_SEEN_KEY)) return;
    } catch {
      // Storage can be blocked; show the popup anyway.
    }
    const timer = window.setTimeout(() => {
      // Skip it when the visitor is already looking at the booking section.
      const section = document.getElementById("rendez-vous");
      if (section) {
        const rect = section.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) return;
      }
      setOpen(true);
      try {
        sessionStorage.setItem(POPUP_SEEN_KEY, "1");
      } catch {
        // Ignore storage errors.
      }
    }, POPUP_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-h-[95vh] w-[calc(100%-1.5rem)] max-w-3xl gap-3 overflow-y-auto rounded-2xl p-4 sm:p-6">
        <div className="pr-8">
          <DialogTitle className="font-display text-xl font-bold tracking-[-0.02em]">{t.popupTitle}</DialogTitle>
          <DialogDescription className="mt-1.5">{t.popupBody}</DialogDescription>
        </div>
        <BookingFrame title={t.iframeTitle} />
      </DialogContent>
    </Dialog>
  );
}

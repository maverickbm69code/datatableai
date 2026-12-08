import { LeadForm } from "@/components/site/lead-form";
import { useLang } from "@/lib/i18n";

const COPY = {
  fr: {
    title: "Votre premier mois est offert.",
    body: "Laissez votre e-mail : on vous recontacte sous 48 heures pour organiser l'export de vos ventes.",
  },
  en: {
    title: "Your first month is on us.",
    body: "Drop us your email and we'll reach out within 48 hours to set up your POS sales export.",
  },
};

/** The contact form block (#contact) shown at the bottom of internal pages. */
export function ContactCta({ title, body }: { title?: string; body?: string }) {
  const t = COPY[useLang()];
  return (
    <section id="contact" className="py-16 md:py-20">
      <div className="shell">
        <div className="relative overflow-hidden rounded-xl border border-cta-border bg-cta-soft px-6 py-12 md:px-14 md:py-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{ backgroundImage: "radial-gradient(60% 70% at 50% 0%, hsl(var(--primary) / 0.10) 0%, transparent 70%)" }}
          />
          <div className="relative flex flex-col items-center text-center">
            <h2 className="text-balance font-display text-[clamp(1.7rem,3.6vw,2.4rem)] font-bold leading-[1.08] tracking-[-0.035em] text-foreground">
              {title ?? t.title}
            </h2>
            <p className="mt-4 max-w-[36rem] text-pretty text-[16px] leading-relaxed text-muted-foreground">{body ?? t.body}</p>
            <div className="mt-8 flex w-full justify-center text-left">
              <LeadForm source="footer" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { FaqList } from "@/components/page/faq-list";
import { RichText } from "@/components/page/rich-text";
import { PageHero } from "@/components/page/page-hero";
import { PageShell } from "@/components/page/page-shell";
import { FAQ } from "@/content/faq";
import { useLang } from "@/lib/i18n";

const COPY = {
  fr: {
    eyebrow: "Questions fréquentes",
    title: "FAQ : les questions des restaurateurs sur DaTable",
    intro:
      "DaTable analyse vos données de caisse et votre concurrence pour vous dire quoi faire, sans rien à installer, avec une visite par mois et un premier mois offert. Voici les réponses aux questions les plus fréquentes.",
    toc: "Sommaire",
    more: "Une autre question ? Laissez votre e-mail en bas de page, on vous recontacte sous 48 heures. Vous pouvez aussi consulter nos [tarifs](/tarifs) et nos [services](/services/).",
  },
  en: {
    eyebrow: "FAQ",
    title: "FAQ: what restaurant operators ask about DaTable",
    intro:
      "DaTable analyzes your POS data and local competition to tell you what to do, with nothing to install, one on-site visit a month and the first month free. Here are straight answers to the most common questions.",
    toc: "Contents",
    more: "Another question? Leave your email at the bottom of the page and we'll get back to you within 48 hours. You can also check our [pricing](/en/pricing) and [services](/en/services/).",
  },
};

export default function FaqPage() {
  const lang = useLang();
  const t = COPY[lang];
  const groups = FAQ[lang];
  return (
    <PageShell>
      <PageHero eyebrow={t.eyebrow} title={t.title} intro={<p>{t.intro}</p>}>
        <nav aria-label={t.toc} className="mt-8">
          <ul className="flex flex-wrap gap-2">
            {groups.map((group) => (
              <li key={group.id}>
                <a
                  href={`#${group.id}`}
                  className="inline-flex h-9 items-center rounded-sm border border-border bg-card px-3.5 text-[13.5px] font-medium text-foreground transition-colors hover:border-border-strong"
                >
                  {group.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>

      <div className="shell flex flex-col gap-16 py-12">
        {groups.map((group) => (
          <section key={group.id} id={group.id} aria-labelledby={`${group.id}-title`}>
            <h2 id={`${group.id}-title`} className="font-display text-[clamp(1.5rem,2.8vw,2rem)] font-bold tracking-[-0.03em] text-foreground">
              {group.title}
            </h2>
            <div className="mt-6">
              <FaqList items={group.items} />
            </div>
          </section>
        ))}
        <p className="prose-dt text-muted-foreground">
          <RichText text={t.more} />
        </p>
      </div>
    </PageShell>
  );
}

import { HOW_IT_WORKS } from "@/content/services";
import { useLang } from "@/lib/i18n";

/** The onboarding and monthly rhythm, as a numbered list. */
export function HowItWorks({ headingLevel = 2 }: { headingLevel?: 2 | 3 }) {
  const t = HOW_IT_WORKS[useLang()];
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <div>
      <Heading className="font-display text-[clamp(1.5rem,2.8vw,2rem)] font-bold tracking-[-0.03em] text-foreground">{t.title}</Heading>
      <ol className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {t.steps.map((step, index) => (
          <li key={step.title} className="card-surface p-6">
            <span
              className="flex h-9 w-9 items-center justify-center rounded-full border border-primary-soft-strong bg-primary-soft font-mono text-[13px] font-medium text-accent-foreground"
              aria-hidden="true"
            >
              {index + 1}
            </span>
            <p className="mt-4 font-display text-[17px] font-semibold tracking-[-0.02em] text-foreground">{step.title}</p>
            <p className="mt-2 text-[14.5px] leading-relaxed text-muted-foreground">{step.body}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

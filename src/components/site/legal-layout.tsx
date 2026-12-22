import type { ReactNode } from "react";

export function LegalLayout({ title, intro, children }: { title: string; intro?: string; children: ReactNode }) {
  return (
    <div className="shell max-w-[820px] py-14 md:py-20">
      <h1 className="font-display text-[clamp(2rem,5vw,3.2rem)] font-bold leading-tight tracking-[-0.035em]">{title}</h1>
      {intro ? <p className="lead mt-4">{intro}</p> : null}
      <div className="mt-10 space-y-10 [&_h2]:font-display [&_h2]:text-[1.5rem] [&_h2]:font-bold [&_h2]:tracking-[-0.02em] [&_li]:mt-2 [&_p]:mt-3 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-6">
        {children}
      </div>
    </div>
  );
}

/** Emplacement visible pour une information de société non encore fournie (jamais inventée). */
export function ToFill({ label }: { label: string }) {
  return (
    <mark className="rounded bg-yellow-200 px-1.5 py-0.5 font-mono text-[0.85em] text-navy" data-a-completer>
      [à compléter : {label}]
    </mark>
  );
}

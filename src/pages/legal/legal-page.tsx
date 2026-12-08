import { Fragment } from "react";

import { ContentBlocks } from "@/components/page/content-blocks";
import { PageHero } from "@/components/page/page-hero";
import { PageShell } from "@/components/page/page-shell";
import { LEGAL_NOTICE, PRIVACY_POLICY } from "@/content/legal";
import { useLang } from "@/lib/i18n";

/** Legal notice and privacy policy share the same layout. */
export default function LegalPage({ doc }: { doc: "legal" | "privacy" }) {
  const lang = useLang();
  const copy = (doc === "legal" ? LEGAL_NOTICE : PRIVACY_POLICY)[lang];
  return (
    <PageShell contact={false}>
      <PageHero eyebrow={copy.eyebrow} title={copy.title} intro={<p>{copy.intro}</p>}>
        <p className="mt-6 font-mono text-[11.5px] uppercase tracking-[0.1em] text-muted-foreground">{copy.updated}</p>
      </PageHero>
      <div className="shell pb-20 pt-6">
        <div className="prose-dt">
          {copy.sections.map((section) => (
            <Fragment key={section.id}>
              <h2 id={section.id}>{section.title}</h2>
              <ContentBlocks blocks={section.blocks} />
            </Fragment>
          ))}
        </div>
      </div>
    </PageShell>
  );
}

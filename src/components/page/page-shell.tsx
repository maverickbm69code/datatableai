import type { ReactNode } from "react";

import { ContactCta } from "@/components/page/contact-cta";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";

/** Header, main content, optional contact block and footer, shared by every internal page. */
export function PageShell({ children, contact = true }: { children: ReactNode; contact?: boolean }) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">
        {children}
        {contact ? <ContactCta /> : null}
      </main>
      <SiteFooter />
    </div>
  );
}

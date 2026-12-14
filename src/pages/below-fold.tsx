import { Booking } from "@/components/site/booking";
import { Expertise } from "@/components/site/expertise";
import { FaqSection } from "@/components/site/faq";
import { Features } from "@/components/site/features";
import { FinalCta } from "@/components/site/final-cta";
import { Pricing } from "@/components/site/pricing";
import { Resources } from "@/components/site/resources";
import { ReportExample } from "@/components/site/report-example";
import { SecuritySection } from "@/components/site/security-section";
import { Simulator } from "@/components/site/simulator";
import { Steps } from "@/components/site/steps";

/** Tout ce qui est sous le hero : un seul morceau de code, chargé juste après le premier affichage. */
export default function BelowFold() {
  return (
    <>
      <Features />
      <ReportExample />
      <Simulator />
      <Steps />
      <Expertise />
      <Pricing />
      <SecuritySection />
      <FaqSection />
      <Resources />
      <FinalCta />
      <Booking />
    </>
  );
}

import { CalendarCheck, ExternalLink } from "lucide-react";
import { useState } from "react";

import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { SITE } from "@/content/site";
import { Link } from "@/lib/router";

const AGENDA_IFRAME = SITE.agenda.iframe;
const AGENDA_PAGE = SITE.agenda.page;

/**
 * Prise de rendez-vous : agenda de notre partenaire Yuply, intégré par iframe.
 * L'iframe ne se charge qu'après un clic : tant que le visiteur ne l'a pas demandé, aucune connexion à un tiers.
 */
export function Booking() {
  const [open, setOpen] = useState(false);
  return (
    <section id="rendez-vous" aria-labelledby="titre-rdv" className="bg-paper py-16 md:py-24">
      <div className="shell">
        <Reveal className="text-center">
          <p className="eyebrow">Réserver un rendez-vous</p>
          <h2 id="titre-rdv" className="h2 mx-auto mt-3 max-w-[22ch]">
            Vous préférez en parler ? Choisissez un créneau.
          </h2>
          <p className="lead mx-auto mt-4 max-w-[38rem]">Un échange découverte avec DaTable, à l'heure qui vous arrange.</p>
        </Reveal>

        <Reveal delay={0.1} className="mx-auto mt-10 max-w-[56rem]">
          {open ? (
            <iframe
              src={AGENDA_IFRAME}
              title="Prendre rendez-vous avec DaTable"
              style={{ width: "100%", height: "700px", maxHeight: "90vh", border: 0, borderRadius: "16px" }}
              loading="lazy"
            />
          ) : (
            <div className="hover-lift flex flex-col items-center rounded-xl border border-navy/10 bg-cream p-8 text-center shadow-card sm:p-12">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-indigo text-white">
                <CalendarCheck className="h-7 w-7" aria-hidden="true" />
              </span>
              <p className="mt-5 max-w-[34rem] text-[16.5px] text-muted">
                L'agenda est fourni par notre partenaire Yuply. Il ne se charge qu'après votre clic : d'ici là, rien n'est envoyé à un tiers.
              </p>
              <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row">
                <Button type="button" onClick={() => setOpen(true)} aria-controls="rendez-vous">
                  Afficher l'agenda
                </Button>
                <a
                  href={AGENDA_PAGE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center gap-2 px-3 text-[15.5px] font-semibold text-indigo-deep underline underline-offset-4"
                >
                  Ouvrir dans un nouvel onglet
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
              <p className="mt-5 text-[14px] text-muted">
                Vos données de rendez-vous : voir la{" "}
                <Link to="/confidentialite" className="underline underline-offset-4">
                  politique de confidentialité
                </Link>
                .
              </p>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}

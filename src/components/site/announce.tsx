import { ArrowRight } from "lucide-react";

/** Bandeau d'information en haut de page : uniquement ce qui est vrai aujourd'hui. */
export function Announce() {
  return (
    <div className="bg-indigo-pale text-[14.5px] text-navy">
      <div className="shell flex min-h-[40px] flex-wrap items-center justify-center gap-x-3 gap-y-0.5 py-2 text-center">
        <span>Analyse découverte gratuite : résultat sous 48 h, sans accès à votre caisse.</span>
        <a href="/#analyse" className="inline-flex items-center gap-1 font-semibold text-indigo-deep underline underline-offset-4">
          Je la demande
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}

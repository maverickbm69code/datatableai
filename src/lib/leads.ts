/**
 * Envoi d'une demande d'analyse gratuite via Netlify Forms.
 * Le formulaire « analyse-gratuite » est déclaré en HTML statique dans index.html (Netlify le détecte au déploiement) ;
 * on envoie ici les mêmes champs par fetch, sans clé ni service tiers.
 */
export const FORM_NAME = "analyse-gratuite";

export const CONSENT_TEXT =
  "J'accepte que DaTable utilise ces informations pour me répondre et réaliser mon analyse. Je peux demander leur suppression à tout moment.";
export const CONSENT_VERSION = "2026-12-v1";

export type LeadInput = {
  email: string;
  restaurant: string;
  city: string;
  consent: boolean;
  /** Champ piège : doit rester vide. */
  website: string;
};

export type Result = { ok: boolean; error?: string };

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/;

export async function submitLead(input: LeadInput): Promise<Result> {
  try {
    const body = new URLSearchParams({
      "form-name": FORM_NAME,
      email: input.email,
      restaurant: input.restaurant,
      city: input.city,
      consent: input.consent ? "oui" : "non",
      consent_version: CONSENT_VERSION,
      consent_at: new Date().toISOString(),
      website: input.website,
    });
    const response = await fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: body.toString(),
    });
    if (response.status === 429) return { ok: false, error: "Trop de demandes. Merci de réessayer dans quelques minutes." };
    if (!response.ok) return { ok: false, error: "Envoi impossible pour le moment. Merci de réessayer ou de nous écrire." };
    return { ok: true };
  } catch {
    return { ok: false, error: "Envoi impossible pour le moment. Vérifiez votre connexion et réessayez." };
  }
}

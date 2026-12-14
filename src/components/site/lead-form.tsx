import { ArrowRight, Check, Loader2 } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link } from "@/lib/router";

import { Button } from "@/components/ui/button";
import { SITE } from "@/content/site";
import { CONSENT_TEXT, EMAIL_RE, submitLead } from "@/lib/leads";
import { cn } from "@/lib/utils";

type Step = 1 | 2 | "done";

const fieldClass =
  "mt-2 block min-h-[52px] w-full rounded-md border border-navy/25 bg-white px-4 text-[17px] text-navy placeholder:text-navy/45 focus:border-indigo aria-[invalid=true]:border-red-700";

function Field({ id, label, error, children }: { id: string; label: string; error?: string | null; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="block font-semibold">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-erreur`} role="alert" className="mt-1.5 text-[14.5px] font-medium text-red-800">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function LeadForm() {
  const [step, setStep] = useState<Step>(1);
  const [email, setEmail] = useState("");
  const [restaurant, setRestaurant] = useState("");
  const [city, setCity] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState(""); // champ piège
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);

  const restaurantRef = useRef<HTMLInputElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (step === 2) restaurantRef.current?.focus();
    if (step === "done") doneRef.current?.focus();
  }, [step]);

  function next(event: FormEvent) {
    event.preventDefault();
    const value = email.trim();
    if (!EMAIL_RE.test(value) || value.length > 254) {
      setErrors({ email: "Cette adresse semble incomplète. Exemple : prenom@restaurant.fr" });
      emailRef.current?.focus();
      return;
    }
    setErrors({});
    setStep(2);
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (sending) return;
    const e: Record<string, string> = {};
    if (restaurant.trim().length < 2) e.restaurant = "Indiquez le nom de votre restaurant.";
    if (city.trim().length < 2) e.city = "Indiquez votre ville.";
    if (!consent) e.consent = "Votre accord est nécessaire pour recevoir l'analyse.";
    setErrors(e);
    setFormError(null);
    if (Object.keys(e).length > 0) {
      const first = Object.keys(e)[0];
      document.getElementById(`champ-${first}`)?.focus();
      return;
    }
    setSending(true);
    const result = await submitLead({ email: email.trim(), restaurant: restaurant.trim(), city: city.trim(), consent, website });
    setSending(false);
    if (!result.ok) {
      setFormError(result.error ?? "Envoi impossible pour le moment. Merci de réessayer.");
      return;
    }
    setStep("done");
  }

  if (step === "done") {
    return (
      <div
        ref={doneRef}
        tabIndex={-1}
        role="status"
        className="rounded-lg border border-ok/30 bg-white p-6 text-left text-navy shadow-card focus:outline-none sm:p-8"
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ok text-white">
          <Check className="h-6 w-6" aria-hidden="true" />
        </span>
        <h3 className="mt-4 text-[1.5rem] font-bold tracking-[-0.025em]">Merci, votre demande est bien reçue.</h3>
        <p className="mt-2 text-muted">
          Nous préparons l'analyse de la carte de <strong className="text-navy">{restaurant.trim()}</strong>. Vous la recevrez sous 48 h à
          l'adresse <strong className="text-navy">{email.trim()}</strong>.
        </p>
        <p className="mt-3 text-[15px] text-muted">
          Une question d'ici là ? Appelez-nous au{" "}
          <a href={SITE.phone.href} className="font-semibold text-indigo-deep underline underline-offset-4">
            {SITE.phone.display}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-navy/10 bg-white p-6 text-left text-navy shadow-lift sm:p-8">
      <div className="flex items-center gap-3" aria-label={`Étape ${step} sur 2`} role="group">
        {[1, 2].map((n) => (
          <span key={n} className="flex items-center gap-2">
            <span
              className={cn(
                "flex h-7 w-7 items-center justify-center rounded-full font-mono text-[13px] font-semibold",
                n <= (step as number) ? "bg-indigo text-white" : "bg-navy/10 text-muted",
              )}
              aria-hidden="true"
            >
              {n < (step as number) ? <Check className="h-4 w-4" /> : n}
            </span>
            {n === 1 ? <span className="h-px w-8 bg-navy/20" aria-hidden="true" /> : null}
          </span>
        ))}
        <span className="ml-1 font-mono text-[13px] text-muted">Étape {step} sur 2</span>
      </div>

      {step === 1 ? (
        <form onSubmit={next} noValidate className="mt-5 space-y-4">
          <Field id="champ-email" label="Votre e-mail" error={errors.email}>
            <input
              ref={emailRef}
              id="champ-email"
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="prenom@restaurant.fr"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              aria-invalid={errors.email ? true : undefined}
              aria-describedby={errors.email ? "champ-email-erreur" : undefined}
              className={fieldClass}
            />
          </Field>
          <Button type="submit" className="w-full">
            Continuer <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Button>
          <p className="text-[14px] text-muted">Aucun accès à votre caisse. Votre carte publique suffit.</p>
        </form>
      ) : (
        <form onSubmit={submit} noValidate className="mt-5 space-y-4">
          <p className="text-[15px] text-muted">
            E-mail : <strong className="text-navy">{email.trim()}</strong>{" "}
            <button
              type="button"
              onClick={() => setStep(1)}
              className="ml-1 rounded font-medium text-indigo-deep underline underline-offset-4"
            >
              Modifier
            </button>
          </p>
          <Field id="champ-restaurant" label="Nom de votre restaurant" error={errors.restaurant}>
            <input
              ref={restaurantRef}
              id="champ-restaurant"
              name="restaurant"
              type="text"
              autoComplete="organization"
              value={restaurant}
              onChange={(event) => setRestaurant(event.target.value)}
              aria-invalid={errors.restaurant ? true : undefined}
              aria-describedby={errors.restaurant ? "champ-restaurant-erreur" : undefined}
              maxLength={120}
              className={fieldClass}
            />
          </Field>
          <Field id="champ-city" label="Votre ville" error={errors.city}>
            <input
              id="champ-city"
              name="city"
              type="text"
              autoComplete="address-level2"
              value={city}
              onChange={(event) => setCity(event.target.value)}
              aria-invalid={errors.city ? true : undefined}
              aria-describedby={errors.city ? "champ-city-erreur" : undefined}
              maxLength={80}
              className={fieldClass}
            />
          </Field>

          {/* Champ piège : invisible pour les personnes, rempli par certains robots. */}
          <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
            <label>
              Ne pas remplir
              <input type="text" name="website" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
            </label>
          </div>

          <div>
            <label htmlFor="champ-consent" className="flex cursor-pointer items-start gap-3">
              <input
                id="champ-consent"
                type="checkbox"
                checked={consent}
                onChange={(event) => setConsent(event.target.checked)}
                aria-invalid={errors.consent ? true : undefined}
                aria-describedby={errors.consent ? "champ-consent-erreur" : undefined}
                className="mt-1 h-6 w-6 shrink-0 accent-indigo"
              />
              <span className="text-[15px] leading-snug">
                {CONSENT_TEXT}{" "}
                <Link to="/confidentialite" className="font-medium text-indigo-deep underline underline-offset-4" target="_blank">
                  Politique de confidentialité
                </Link>
              </span>
            </label>
            {errors.consent ? (
              <p id="champ-consent-erreur" role="alert" className="mt-1.5 text-[14.5px] font-medium text-red-800">
                {errors.consent}
              </p>
            ) : null}
          </div>

          {formError ? (
            <p role="alert" className="rounded-md bg-red-50 px-4 py-3 text-[15px] font-medium text-red-900">
              {formError}
            </p>
          ) : null}

          <Button type="submit" className="w-full" disabled={sending}>
            {sending ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /> : null}
            {sending ? "Envoi en cours" : "Demander mon analyse gratuite"}
          </Button>
        </form>
      )}
    </div>
  );
}

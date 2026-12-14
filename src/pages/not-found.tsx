import { ButtonLink } from "@/components/ui/button";
import { usePageMeta } from "@/lib/use-page-meta";

export default function NotFound() {
  usePageMeta({ title: "Page introuvable | DaTable", description: "Cette page n'existe pas.", path: "/404", noindex: true });
  return (
    <div className="shell py-24 text-center">
      <p className="eyebrow">Erreur 404</p>
      <h1 className="h2 mt-3">Cette page n'existe pas.</h1>
      <p className="lead mt-4">Elle a peut-être changé d'adresse.</p>
      <div className="mt-8">
        <ButtonLink href="/">Retour à l'accueil</ButtonLink>
      </div>
    </div>
  );
}

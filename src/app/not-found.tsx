import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <Container className="py-24 text-center">
      <h1 className="font-display text-4xl text-forest">Page introuvable</h1>
      <p className="mt-3 text-muted">La page demandée n’existe pas ou a été déplacée.</p>
      <div className="mt-8">
        <ButtonLink href="/">Retour à l’accueil</ButtonLink>
      </div>
    </Container>
  );
}

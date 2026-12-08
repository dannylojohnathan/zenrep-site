import { LegalDocument } from "@/components/legal/LegalDocument";
import { termsOfUseContent } from "@/content/legal";
import { buildMetadata } from "@/lib/seo/buildMetadata";

export const metadata = buildMetadata({
  title: "Termos de Uso",
  description: "Condições de acesso e uso da plataforma ZenRep.",
  path: "/termos-de-uso",
});

export default function TermsOfUsePage() {
  return (
    <LegalDocument
      content={termsOfUseContent}
      crossLink={{ label: "Ler a Política de Privacidade", href: "/politica-de-privacidade" }}
    />
  );
}

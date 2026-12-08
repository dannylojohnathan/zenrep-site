import { LegalDocument } from "@/components/legal/LegalDocument";
import { privacyPolicyContent } from "@/content/legal";
import { buildMetadata } from "@/lib/seo/buildMetadata";

export const metadata = buildMetadata({
  title: "Política de Privacidade",
  description: "Como o ZenRep coleta, usa e protege os seus dados, conforme a LGPD.",
  path: "/politica-de-privacidade",
});

export default function PrivacyPolicyPage() {
  return (
    <LegalDocument
      content={privacyPolicyContent}
      crossLink={{ label: "Ler os Termos de Uso", href: "/termos-de-uso" }}
    />
  );
}

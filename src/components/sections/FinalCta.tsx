import { Icon } from "@/components/ui/Icons";
import { StoreButtons } from "@/components/ui/StoreButtons";
import { siteConfig } from "@/content/site";

export function FinalCta() {
  return (
    <section className="sec dl" id="baixar">
      <div className="w">
        <Icon name="z" className="logoz" />
        <h2>
          Seu próximo <span style={{ whiteSpace: "nowrap" }}>check-in</span> começa aqui
        </h2>
        <p>{siteConfig.tagline}, de graça no seu celular.</p>
        <StoreButtons />
      </div>
    </section>
  );
}

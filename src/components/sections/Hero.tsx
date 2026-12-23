import { Screenshot } from "@/components/ui/Screenshot";
import { StoreButtons } from "@/components/ui/StoreButtons";
import { siteConfig } from "@/content/site";

export function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="w">
        <div>
          <h1>{siteConfig.headline}</h1>
          <p>
            Siga treinos guiados, faça check-in e some pontos no ranking. O ZenRep mostra o quanto você já fez e dá um
            motivo para voltar amanhã.
          </p>
          <StoreButtons webApp />
        </div>
        <div className="duo">
          <Screenshot name="checkin" className="a" eager alt="Tela de check-in feito: 6 dias seguidos, 50 pontos e 279 kcal" />
          <Screenshot name="ranking" className="b" eager alt="Tela de ranking com a classificação por pontos" />
        </div>
      </div>
    </section>
  );
}

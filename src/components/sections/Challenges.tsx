import { Icon } from "@/components/ui/Icons";
import { Screenshot } from "@/components/ui/Screenshot";

const highlights = [
  "Check-ins, dias seguidos, minutos ou calorias: você decide a métrica.",
  "Convide por link até quem ainda não usa o ZenRep.",
  "Stories de 24 horas que só o grupo vê.",
  "No fim, pódio para todo mundo ver e compartilhar.",
];

export function Challenges() {
  return (
    <section className="sec limeb" id="desafios">
      <div className="w">
        <div>
          <p className="tag">Em breve</p>
          <h2>Treinar com amigos muda o jogo</h2>
          <p className="lead">
            Monte uma meta só sua ou um desafio em grupo. Escolha o que conta, defina até quando e acompanhe quem está na
            frente.
          </p>
          <ul className="tick">
            {highlights.map((highlight) => (
              <li key={highlight}>
                <Icon name="check" />
                {highlight}
              </li>
            ))}
          </ul>
        </div>
        <div className="two">
          <figure>
            <Screenshot name="desafio" alt="Desafio em andamento: progresso de 12 de 20 check-ins, stories do grupo e classificação" />
            <figcaption>Durante o desafio</figcaption>
          </figure>
          <figure>
            <Screenshot name="podio" alt="Desafio encerrado: pódio com primeiro, segundo e terceiro lugar" />
            <figcaption>Quando termina</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

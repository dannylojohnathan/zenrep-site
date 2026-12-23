import { Screenshot } from "@/components/ui/Screenshot";

const screens = [
  {
    name: "exercicio",
    alt: "Exercício aberto: animação do mergulho na paralela, músculos trabalhados, séries, repetições, descanso e instruções",
    title: "Exercício explicado",
    text: "Animação do movimento, músculos trabalhados, intensidade e a execução em etapas.",
  },
  {
    name: "treino-guiado",
    alt: "Treino guiado: série 1 de 3, 12 repetições, campo de carga e botão concluir série",
    title: "Treino guiado",
    text: "Uma série por vez, com as repetições na tela e espaço para anotar a carga.",
  },
  {
    name: "descanso",
    alt: "Descanso entre séries com contagem de 32 segundos e opção de pular",
    title: "Descanso no tempo certo",
    text: "O cronômetro avisa a próxima série. Dá para somar, tirar 15 segundos ou pular.",
  },
];

export function Exercises() {
  return (
    <section className="sec ex" id="exercicios">
      <div className="w">
        <h2>Saiba o que fazer em cada série</h2>
        <p className="lead">
          Abra um exercício para ver como executar ou inicie o treino guiado e siga o passo a passo, do primeiro movimento
          ao último descanso.
        </p>
        <div className="trio" tabIndex={0} role="group" aria-label="Telas de exercício e treino guiado">
          {screens.map((screen) => (
            <figure key={screen.name}>
              <Screenshot name={screen.name} alt={screen.alt} />
              <figcaption>
                <h3>{screen.title}</h3>
                <p>{screen.text}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

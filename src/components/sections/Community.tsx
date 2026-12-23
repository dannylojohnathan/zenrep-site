import { Screenshot } from "@/components/ui/Screenshot";

const features = [
  { title: "Timeline ao vivo", text: "Check-ins, treinos e conquistas de quem você segue, assim que acontecem." },
  { title: "Treinos para salvar", text: "Encontrou um treino bom? Salve e faça. Publicou o seu? Veja quem curtiu e salvou." },
  { title: "Ranking por pontos", text: "Sua posição muda conforme você aparece para treinar, não conforme o peso que levanta." },
];

export function Community() {
  return (
    <section className="sec com" id="comunidade">
      <div className="w">
        <Screenshot name="comunidade" alt="Timeline da comunidade com check-ins, treinos publicados e conquistas" />
        <div>
          <h2>Uma comunidade que nota quando você treina</h2>
          <div className="rows">
            {features.map((feature) => (
              <div key={feature.title}>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import { Icon } from "@/components/ui/Icons";

const steps = [
  {
    icon: "dumbbell",
    title: "Escolha o treino",
    text: "Crie o seu, do seu jeito, ou salve um treino publicado por alguém da comunidade.",
  },
  {
    icon: "check",
    title: "Faça o check-in",
    text: "Terminou? Registre com a localização da academia. O treino entra na sua sequência de dias.",
  },
  {
    icon: "award",
    title: "Some conquistas",
    text: "Cada check-in rende pontos, move você no ranking e aproxima do próximo badge.",
  },
];

export function HowItWorks() {
  return (
    <section className="sec" id="como-funciona">
      <div className="w">
        <h2>Do treino à conquista em três passos</h2>
        <ol className="steps">
          {steps.map((step) => (
            <li key={step.title}>
              <span className="ic">
                <Icon name={step.icon} />
              </span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

import { Icon } from "@/components/ui/Icons";

const questions = [
  {
    question: "O ZenRep é gratuito?",
    answer:
      "Sim. Check-ins, treinos guiados, ranking e conquistas são gratuitos. A versão gratuita exibe anúncios, e haverá uma assinatura opcional para quem preferir usar sem publicidade.",
  },
  {
    question: "Quando o app será lançado?",
    answer:
      "Estamos preparando a chegada à App Store e ao Google Play. O lançamento começa por Patos, na Paraíba, e depois segue para o resto do Brasil.",
  },
  {
    question: "Sou iniciante. Serve para mim?",
    answer:
      "Serve. O ZenRep valoriza a constância: aparecer para treinar já conta pontos, seja qual for o seu nível. Você pode começar salvando um treino da comunidade.",
  },
  {
    question: "Vou poder desafiar quem não tem o app?",
    answer:
      "Vai, quando os desafios em grupo chegarem. O link de convite leva a pessoa até a loja de apps e, depois do cadastro, ela entra direto no seu desafio.",
  },
  {
    question: "Quem verá os stories do desafio?",
    answer:
      "Só os participantes do grupo, por 24 horas. Os stories chegam junto com os desafios, são opcionais e não alteram check-ins nem classificação.",
  },
];

export function Faq() {
  return (
    <section className="sec faq" id="perguntas">
      <div className="w">
        <h2>Perguntas frequentes</h2>
        <div>
          {questions.map(({ question, answer }, index) => (
            <details key={question} open={index === 0}>
              <summary>
                {question}
                <Icon name="plus" />
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

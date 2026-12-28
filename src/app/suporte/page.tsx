import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/content/site";
import { buildMetadata } from "@/lib/seo/buildMetadata";

const { email, href } = siteConfig.support;

export const metadata = buildMetadata({
  title: "Suporte",
  description: `Precisa de ajuda com o ZenRep? Fale com a gente por ${email}.`,
  path: href,
});

// Prazos e caminhos do app seguem os Termos de Uso e a Política de Privacidade (src/content/legal.ts).
const topics = [
  {
    title: "Problemas no app",
    text: "Conte o que aconteceu, o modelo do celular e a versão do sistema. Se puder, anexe uma captura de tela.",
  },
  {
    title: "Conta e acesso",
    text: "Escreva do e-mail cadastrado no ZenRep, para encontrarmos a sua conta. Nunca envie a sua senha.",
  },
  {
    title: "Denúncias",
    text: "No app, abra o perfil ou o treino público, toque no botão de opções e escolha “Denunciar”. Você também pode denunciar por e-mail, mesmo sem ter conta. Analisamos em até 24 horas.",
  },
  {
    title: "Excluir a conta",
    text: "No app, acesse Configurações → Excluir conta. Se não conseguir entrar, peça a exclusão por e-mail:",
    email: "privacidade@zenrep.com.br",
  },
];

export default function SupportPage() {
  return (
    <Container className="pt-10 pb-16 md:pt-16 md:pb-[104px]">
      <article className="mx-auto max-w-[760px]">
        <header className="flex flex-col items-start gap-5">
          <Eyebrow>suporte</Eyebrow>
          <SectionHeading as="h1">Como podemos ajudar?</SectionHeading>
          <p className="m-0 text-lg text-content-soft">
            Escreva para a gente. Atendemos de segunda a sexta, das 9h às 18h (horário de Brasília).
          </p>
          <a className="btn pri" href={`mailto:${email}`}>
            {email}
          </a>
          <p className="m-0 text-base text-content-soft">
            No app, acesse Configurações → Fale conosco.
          </p>
        </header>

        <div className="rows">
          {topics.map((topic) => (
            <div key={topic.title}>
              <h2 className="text-[21px] leading-[1.3] tracking-normal">{topic.title}</h2>
              <p>
                {topic.text}
                {topic.email && (
                  <>
                    {" "}
                    <a href={`mailto:${topic.email}`}>{topic.email}</a>
                  </>
                )}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-6 border-t border-edge pt-6 text-base text-content-soft">
          Veja também as <Link href="/#perguntas">perguntas frequentes</Link>, os{" "}
          <Link href="/termos-de-uso">Termos de Uso</Link> e a{" "}
          <Link href="/politica-de-privacidade">Política de Privacidade</Link>.
        </p>
      </article>
    </Container>
  );
}

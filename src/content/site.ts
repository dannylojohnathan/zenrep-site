export const siteConfig = {
  name: "ZenRep",
  // Trocar pelo domínio real no deploy.
  url: "https://zenrep.app",
  webAppUrl: "https://app.zenrep.com.br",
  // Quando o app estiver nas lojas, cole os links aqui: os botões deixam de mostrar "Em breve".
  stores: { appStore: "", googlePlay: "" },
  tagline: "Check-ins, Conquistas e Comunidade Fitness",
  headline: "Constância que vira conquista",
  description:
    "Check-ins, Conquistas e Comunidade Fitness. O ZenRep transforma constância em conquista, sozinho ou com amigos.",
  locale: "pt_BR",
  // O blog ainda não está no ar (será publicado pelo WordPress): o item sem href aparece como "Em breve".
  navigation: [
    { label: "Como funciona", href: "/#como-funciona" },
    { label: "Desafios", href: "/#desafios" },
    { label: "Exercícios", href: "/#exercicios" },
    { label: "Perguntas", href: "/#perguntas" },
    { label: "Blog", href: null },
  ],
  legalLinks: [
    { label: "Termos de uso", href: "/termos-de-uso" },
    { label: "Privacidade", href: "/politica-de-privacidade" },
  ],
} as const;

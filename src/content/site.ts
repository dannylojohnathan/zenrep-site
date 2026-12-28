export const siteConfig = {
  name: "ZenRep",
  // Domínio oficial: base da URL canônica, do sitemap, do robots e do compartilhamento.
  url: "https://www.zenrep.com.br",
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
  // Endereço e página informados na App Store e no Google Play: não mude a rota sem atualizar as lojas.
  support: { label: "Suporte", href: "/suporte", email: "suporte@zenrep.com.br" },
  legalLinks: [
    { label: "Termos de uso", href: "/termos-de-uso" },
    { label: "Privacidade", href: "/politica-de-privacidade" },
  ],
} as const;

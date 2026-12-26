/**
 * Conteúdo dos documentos legais (Termos de Uso e Política de Privacidade),
 * estruturado a partir de `zenrep_Termos_Uso_Privacidade_LGPD`.
 *
 * Apenas dados — o `.tsx` apenas desenha a partir deste modelo. Campos de
 * contato/identificação ainda não definidos devem ser marcados com `[A PREENCHER]`.
 */

export type LegalBlock =
  | { kind: "paragraph"; text: string }
  | { kind: "list"; items: string[] }
  | { kind: "note"; text: string };

export interface LegalSubsection {
  id: string;
  heading: string;
  blocks: LegalBlock[];
}

export interface LegalSection {
  id: string;
  /** Título de grupo (a Política tem vários; os Termos não usam). */
  title?: string;
  subsections: LegalSubsection[];
}

export interface LegalDocumentContent {
  eyebrow: string;
  title: string;
  intro: LegalBlock[];
  lastUpdated: string;
  version: string;
  sections: LegalSection[];
}

const LGPD_REFERENCE =
  "Conforme Lei Geral de Proteção de Dados (LGPD) — Lei nº 13.709/2018";
const TERMS_LAST_UPDATED = "26 de dezembro de 2026";
const TERMS_VERSION = "Versão 1.2 · Dezembro 2026";

export const termsOfUseContent: LegalDocumentContent = {
  eyebrow: "documento legal",
  title: "Termos de Uso",
  lastUpdated: TERMS_LAST_UPDATED,
  version: TERMS_VERSION,
  intro: [
    {
      kind: "paragraph",
      text: "Estes Termos seguem a legislação brasileira, em especial a Lei Geral de Proteção de Dados (LGPD, Lei nº 13.709/2018), o Marco Civil da Internet (Lei nº 12.965/2014), o Código de Defesa do Consumidor (Lei nº 8.078/1990) e o Estatuto Digital da Criança e do Adolescente (Lei nº 15.211/2025).",
    },
  ],
  sections: [
    {
      id: "termos",
      subsections: [
        {
          id: "1-1",
          heading: "1.1. Definição e Escopo",
          blocks: [
            {
              kind: "paragraph",
              text: "A ZENREP é uma plataforma digital de treinos personalizados que oferece programas de exercícios, orientações e acompanhamento de desempenho físico. Estes Termos de Uso estabelecem as condições para o acesso e utilização da plataforma ZENREP (em qualquer formato: web, aplicativo móvel ou outros). Ao acessar e usar a ZENREP, você concorda em cumprir todos os termos, condições e políticas descritos neste documento."
            }
          ]
        },
        {
          id: "1-2",
          heading: "1.2. Elegibilidade do Usuário",
          blocks: [
            {
              kind: "paragraph",
              text: "A ZenRep é destinada exclusivamente a maiores de 18 (dezoito) anos. Menores de idade não podem criar conta nem usar a plataforma, mesmo com autorização do responsável. Para usar a ZenRep, você precisa:",
            },
            {
              kind: "list",
              items: [
                "Ter 18 anos ou mais.",
                "Ter capacidade legal para aceitar estes Termos.",
                "Não estar proibido por lei de usar os serviços.",
                "Aceitar os termos de forma voluntária e consciente.",
              ],
            },
            {
              kind: "paragraph",
              text: "Podemos confirmar sua idade pela data de nascimento informada e pela faixa etária fornecida pela loja de aplicativos ou pelo sistema do seu aparelho.",
            },
            {
              kind: "paragraph",
              text: "Se identificarmos ou houver indícios de que uma conta pertence a menor de 18 anos, poderemos suspendê-la ou encerrá-la. Se for um engano, você pode contestar por suporte@zenrep.com.br. Pais e responsáveis podem avisar sobre contas de menores e pedir a exclusão dos dados por privacidade@zenrep.com.br.",
            },
          ],
        },
        {
          id: "1-3",
          heading: "1.3. Isenção de Responsabilidade Médica",
          blocks: [
            {
              kind: "paragraph",
              text: "A ZENREP não é um serviço médico. Os programas de treino oferecidos são orientativos e educacionais. Não constitui diagnóstico, tratamento, prescrição ou recomendação médica. Você reconhece que:"
            },
            {
              kind: "list",
              items: [
                "A plataforma não substitui acompanhamento médico ou de profissional qualificado.",
                "Antes de iniciar qualquer programa de exercícios, consulte um médico.",
                "Você é responsável por sua saúde e segurança ao realizar os exercícios.",
                "A ZENREP não é responsável por lesões ou problemas de saúde decorrentes do uso da plataforma."
              ]
            }
          ]
        },
        {
          id: "1-4",
          heading: "1.4. Direitos de Propriedade Intelectual",
          blocks: [
            {
              kind: "paragraph",
              text: "Todo conteúdo da plataforma ZENREP (textos, imagens, vídeos, programas de treino, design) é propriedade intelectual da ZENREP ou de seus licenciantes. Você tem direito de usar o conteúdo exclusivamente para fins pessoais e não comerciais. É expressamente proibido:"
            },
            {
              kind: "list",
              items: [
                "Copiar, modificar, reproduzir ou distribuir conteúdo sem autorização.",
                "Usar conteúdo para fins comerciais.",
                "Criar obras derivadas sem permissão.",
                "Contornar sistemas de proteção técnica."
              ]
            }
          ]
        },
        {
          id: "1-5",
          heading: "1.5. Limitações de Responsabilidade",
          blocks: [
            {
              kind: "paragraph",
              text: "Na máxima extensão permitida pela lei, a ZenRep não se responsabiliza por:",
            },
            {
              kind: "list",
              items: [
                "Lucros cessantes e danos indiretos.",
                "Interrupções ou falhas causadas por terceiros, por força maior ou pela conexão e pelo aparelho do usuário.",
                "Conteúdo publicado por usuários, observada a legislação aplicável, em especial o Marco Civil da Internet.",
              ],
            },
            {
              kind: "note",
              text: "Nada nestes Termos afasta ou reduz direitos garantidos pelo Código de Defesa do Consumidor ou pela LGPD, nem a responsabilidade da ZenRep por danos que ela causar, inclusive no tratamento de dados pessoais.",
            },
          ],
        },
        {
          id: "1-6",
          heading: "1.6. Modificação dos Termos",
          blocks: [
            {
              kind: "paragraph",
              text: "Podemos modificar estes Termos. Alterações significativas serão comunicadas por e-mail ou notificação na plataforma antes de valerem. Se você não concordar, pode encerrar sua conta. O uso da plataforma após a vigência das alterações significa que você as aceitou. Quando a lei exigir um novo consentimento, ele será pedido separadamente.",
            },
          ],
        },
        {
          id: "1-7",
          heading: "1.7. Encerramento de Conta",
          blocks: [
            {
              kind: "paragraph",
              text: "Você pode encerrar sua conta a qualquer momento em Configurações → Excluir conta no app. A ZenRep pode suspender ou encerrar contas que violem estes Termos. Os efeitos sobre seus dados estão descritos na seção 1.12 e na Política de Privacidade.",
            },
          ],
        },
        {
          id: "1-8",
          heading: "1.8. Conteúdo do Usuário e Regras de Conduta",
          blocks: [
            {
              kind: "paragraph",
              text: "Nome, foto de perfil, biografia, nomes de redes sociais e treinos publicados podem ser vistos por outras pessoas. Você é responsável pelo que publica e declara ter o direito de publicá-lo.",
            },
            {
              kind: "paragraph",
              text: "O conteúdo continua sendo seu. Você autoriza a ZenRep, de forma gratuita e não exclusiva, a armazená-lo e exibi-lo na plataforma enquanto for necessário para prestar o serviço.",
            },
            {
              kind: "paragraph",
              text: "A ZenRep não tolera conteúdo ofensivo nem comportamento abusivo. É proibido publicar ou praticar:",
            },
            {
              kind: "list",
              items: [
                "Conteúdo ilegal, ou que incentive atividades ilegais.",
                "Conteúdo sexual, pornográfico ou com nudez.",
                "Qualquer conteúdo que explore, sexualize ou coloque em risco crianças e adolescentes.",
                "Discurso de ódio ou discriminação por raça, cor, etnia, religião, origem, gênero, orientação sexual, deficiência, idade ou aparência.",
                "Assédio, intimidação, ameaças, perseguição ou humilhação.",
                "Violência, automutilação ou práticas que ponham a saúde em risco, inclusive em treinos.",
                "Imagem, voz, nome ou dados pessoais de outra pessoa sem permissão.",
                "Perfis falsos ou que se passem por outra pessoa ou organização.",
                "Spam, golpes e publicidade não autorizada.",
                "Conteúdo que viole direitos autorais, marcas ou outros direitos de terceiros.",
              ],
            },
            {
              kind: "paragraph",
              text: "Textos com termos proibidos podem ser recusados automaticamente antes da publicação.",
            },
          ],
        },
        {
          id: "1-9",
          heading: "1.9. Como Denunciar e Bloquear",
          blocks: [
            {
              kind: "list",
              items: [
                "Denunciar: abra o perfil ou o treino público, toque no botão de opções, escolha \"Denunciar\" e informe o motivo.",
                "Bloquear: abra o perfil da pessoa, toque no botão de opções e escolha \"Bloquear\". Vocês deixam de se seguir e de ver um ao outro, e a pessoa não é avisada.",
                "Desbloquear: acesse Configurações → Pessoas bloqueadas e toque em \"Desbloquear\".",
              ],
            },
            {
              kind: "paragraph",
              text: "Analisamos as denúncias em até 24 horas. Quem foi denunciado não é informado sobre quem denunciou. Você também pode denunciar, inclusive sem ter conta, por suporte@zenrep.com.br.",
            },
            {
              kind: "paragraph",
              text: "Imagens íntimas divulgadas sem autorização e violações a direitos de crianças e adolescentes podem ser comunicadas pela própria vítima, por seu representante ou, no caso de menores, também pelo Ministério Público e por entidades de defesa. O conteúdo que viole esses direitos será removido sem necessidade de ordem judicial, e os casos previstos em lei serão comunicados às autoridades.",
            },
          ],
        },
        {
          id: "1-10",
          heading: "1.10. Moderação, Suspensão e Recurso",
          blocks: [
            {
              kind: "paragraph",
              text: "A ZenRep pode, ao constatar violação destes Termos ou da lei:",
            },
            {
              kind: "list",
              items: [
                "Remover ou ocultar o conteúdo.",
                "Impedir que um treino removido seja publicado novamente.",
                "Suspender ou encerrar a conta.",
              ],
            },
            {
              kind: "paragraph",
              text: "A decisão considera a gravidade e a repetição da conduta. Você pode pedir os motivos e contestar a remoção do conteúdo ou a suspensão da conta por suporte@zenrep.com.br. O pedido será analisado por uma pessoa e respondido por e-mail.",
            },
            {
              kind: "paragraph",
              text: "O uso abusivo ou de má-fé das denúncias também viola estes Termos.",
            },
          ],
        },
        {
          id: "1-11",
          heading: "1.11. Proteção de Dados Pessoais (LGPD)",
          blocks: [
            {
              kind: "paragraph",
              text: "Os dados pessoais são tratados conforme a LGPD e a Política de Privacidade, que informa quais dados coletamos, para que os usamos, com quem os compartilhamos e por quanto tempo os guardamos. O tratamento segue, entre outros, os princípios da finalidade, necessidade, transparência, segurança e não discriminação (art. 6º) e se apoia nas bases legais do art. 7º, como a execução do contrato e o consentimento.",
            },
            {
              kind: "paragraph",
              text: "Como titular, você pode, sem custo (art. 18):",
            },
            {
              kind: "list",
              items: [
                "Confirmar se tratamos seus dados e acessá-los.",
                "Corrigir dados incompletos, inexatos ou desatualizados.",
                "Pedir a anonimização, o bloqueio ou a eliminação de dados desnecessários, excessivos ou tratados em desacordo com a lei.",
                "Pedir a portabilidade e a eliminação dos dados tratados com consentimento, ressalvadas as hipóteses legais de conservação.",
                "Saber com quem compartilhamos seus dados.",
                "Ser informado sobre as consequências de não consentir e revogar o consentimento.",
              ],
            },
            {
              kind: "paragraph",
              text: "Envie o pedido para privacidade@zenrep.com.br ou fale com o Encarregado pelo tratamento de dados em dpo@zenrep.com.br. Você também pode apresentar reclamação à Autoridade Nacional de Proteção de Dados (ANPD).",
            },
          ],
        },
        {
          id: "1-12",
          heading: "1.12. Dados Após o Encerramento e Denúncias",
          blocks: [
            {
              kind: "paragraph",
              text: "Para apurar uma denúncia, guardamos o motivo, o relato e uma cópia do conteúdo denunciado. Denúncias resolvidas são apagadas após 180 dias.",
            },
            {
              kind: "list",
              items: [
                "Se você excluir sua conta, seus dados são apagados, incluindo as denúncias feitas contra você, salvo o que a lei obrigar a guardar (LGPD, art. 16). Cópias de segurança podem mantê-los por prazo limitado.",
                "Denúncias que você tiver feito podem ser mantidas sem identificar você, para proteger outros usuários.",
                "Numa conta suspensa, os dados são preservados. Como ela não permite entrar no app, peça a exclusão por privacidade@zenrep.com.br.",
              ],
            },
          ],
        },
        {
          id: "1-13",
          heading: "1.13. Lei Aplicável e Foro",
          blocks: [
            {
              kind: "paragraph",
              text: "Estes Termos são regidos pelas leis brasileiras. Fica eleito o foro do domicílio do usuário no Brasil para resolver qualquer disputa.",
            },
          ],
        },
        {
          id: "1-14",
          heading: "1.14. Contato",
          blocks: [
            {
              kind: "paragraph",
              text: "ZenRep, operada por Francielly Luanne de Sousa Bernardino, CNPJ 70.416.723/0001-51.",
            },
            {
              kind: "list",
              items: [
                "Suporte e denúncias: suporte@zenrep.com.br, ou Configurações → Fale conosco no app.",
                "Privacidade: privacidade@zenrep.com.br.",
                "Encarregado de Proteção de Dados: dpo@zenrep.com.br.",
              ],
            },
          ],
        },
      ]
    }
  ]
};

export const privacyPolicyContent: LegalDocumentContent = {
  eyebrow: "documento legal",
  title: "Política de Privacidade",
  lastUpdated: "26 de dezembro de 2026",
  version: "Versão 1.5 · Dezembro 2026",
  intro: [{ kind: "paragraph", text: LGPD_REFERENCE }],
  sections: [
    {
      id: "politica",
      title: "2. Política de Privacidade",
      subsections: [
        {
          id: "2-1",
          heading: "2.1. Responsável pelos Dados",
          blocks: [
            {
              kind: "list",
              items: [
                "Controlador de Dados: ZENREP, operada por Francielly Luanne de Sousa Bernardino",
                "Representante Legal: Francielly Luanne de Sousa Bernardino",
                "CNPJ: 70.416.723/0001-51",
                "Endereço: Rua Erminio Ramberto Pires Torres, Novo Horizonte, CEP 58740-759",
                "Email de Contato: contato@zenrep.com.br",
                "Encarregado de Proteção de Dados (DPO): Francielly Luanne de Sousa Bernardino",
                "Email do DPO: dpo@zenrep.com.br"
              ]
            }
          ]
        },
        {
          id: "2-2",
          heading: "2.2. Quais Dados Coletamos",
          blocks: [
            {
              kind: "paragraph",
              text: "A ZENREP coleta dados essenciais para personalizar sua experiência de treino e melhorar os serviços:"
            },
            {
              kind: "paragraph",
              text: "a) Dados de Identificação (Obrigatório)"
            },
            {
              kind: "list",
              items: [
                "Nome completo",
                "Endereço de email",
                "Data de nascimento (obrigatória).",
                "Faixa etária informada pela loja de aplicativos ou pelo sistema do aparelho, quando disponível.",
                "Foto de perfil.",
                "Dados de login com Google ou Apple, quando você optar por esse método."
              ]
            },
            { kind: "paragraph", text: "b) Dados Físicos" },
            {
              kind: "list",
              items: [
                "Altura (em cm), obrigatória. Usamos a altura para estimar de forma aproximada as calorias gastas nos treinos e orientar seu progresso.",
                "Peso (em kg)."
              ]
            },
            { kind: "paragraph", text: "c) Dados de Uso da Plataforma" },
            {
              kind: "list",
              items: [
                "Histórico de treinos realizados.",
                "Progresso e resultados.",
                "Preferências de treino.",
                "Capas de treino escolhidas.",
                "Localização do check-in, incluindo cidade e estado.",
                "Identificador do aparelho, para envio de notificações.",
                "Data e hora de acesso."
              ]
            },
            {
              kind: "paragraph",
              text: "d) Dados Públicos. Seu perfil, os treinos que você publicar e sua atividade ficam visíveis para seus seguidores na plataforma."
            },
            {
              kind: "note",
              text: "A ZENREP não coleta dados de saúde, como lesões, condições médicas, histórico de cirurgias, medicações em uso ou alergias."
            }
          ]
        },
        {
          id: "2-3",
          heading: "2.3. Base Legal para Processamento de Dados",
          blocks: [
            {
              kind: "paragraph",
              text: "Conforme LGPD (Art. 7º), processamos seus dados com base nas seguintes justificativas legais:"
            },
            { kind: "paragraph", text: "Dados de Identificação" },
            {
              kind: "list",
              items: [
                "Consentimento informado para criação de conta.",
                "Execução de contrato de prestação de serviço."
              ]
            },
            { kind: "paragraph", text: "Dados Físicos e de Uso" },
            {
              kind: "list",
              items: [
                "Execução de contrato, no caso da altura, necessária para a estimativa de calorias oferecida pelo app.",
                "Consentimento informado.",
                "Legítimo interesse em personalizar e melhorar os treinos."
              ]
            }
          ]
        },
        {
          id: "2-4",
          heading: "2.4. Como Usamos Seus Dados",
          blocks: [
            {
              kind: "paragraph",
              text: "Seus dados são processados exclusivamente para:"
            },
            {
              kind: "list",
              items: [
                "Criar e manter sua conta na plataforma.",
                "Confirmar que você tem 18 anos ou mais.",
                "Personalizar programas de treino conforme seu perfil físico.",
                "Estimar de forma aproximada as calorias gastas, para orientar seu progresso. A estimativa é apenas uma referência e não tem valor de avaliação médica ou nutricional.",
                "Acompanhar seu progresso.",
                "Enviar notificações sobre treinos e atualizações.",
                "Melhorar algoritmos de recomendação.",
                "Cumprir obrigações legais e regulatórias.",
                "Responder a solicitações de suporte."
              ]
            }
          ]
        },
        {
          id: "2-5",
          heading: "2.5. Compartilhamento de Dados",
          blocks: [
            {
              kind: "paragraph",
              text: "Seus dados NÃO são vendidos, alugados ou compartilhados para fins de marketing ou publicidade. Podemos compartilhar dados com:"
            },
            { kind: "paragraph", text: "Prestadores de Serviço Terceirizados" },
            {
              kind: "paragraph",
              text: "Somente para os fins específicos de cada serviço. Exemplos:"
            },
            {
              kind: "list",
              items: [
                "Serviços de hospedagem e armazenamento em nuvem.",
                "Serviço de envio de e-mails.",
                "Google (Firebase e Google Analytics), para análise de uso. O Google Analytics só é ativado depois que você aceita o uso de cookies de análise. No app, o identificador da sua conta é enviado a ele nesse caso; no site www.zenrep.com.br, não há identificação do visitante.",
                "Apple, para login com Apple e envio de notificações."
              ]
            },
            { kind: "paragraph", text: "Autoridades Legais" },
            {
              kind: "list",
              items: [
                "Se exigido por lei, ordem judicial ou ato administrativo."
              ]
            },
            { kind: "paragraph", text: "Em Caso de Fusão ou Venda" },
            {
              kind: "list",
              items: [
                "Se a ZENREP for adquirida, fusionada ou tiver seus ativos transferidos, notificaremos você com antecedência."
              ]
            }
          ]
        },
        {
          id: "2-6",
          heading: "2.6. Segurança dos Dados",
          blocks: [
            {
              kind: "paragraph",
              text: "Implementamos medidas técnicas e organizacionais para proteger seus dados:"
            },
            { kind: "paragraph", text: "Proteção Técnica" },
            {
              kind: "list",
              items: [
                "Criptografia de dados em trânsito (HTTPS/TLS 1.2 ou superior).",
                "Firewalls e sistemas de detecção de intrusão."
              ]
            },
            { kind: "paragraph", text: "Proteção Organizacional" },
            {
              kind: "list",
              items: [
                "Treinamento de funcionários sobre proteção de dados.",
                "Acesso limitado (princípio do menor privilégio).",
                "Acordos de sigilo com terceiros.",
                "Auditorias regulares de segurança."
              ]
            },
            {
              kind: "paragraph",
              text: "Reconhecemos que nenhum sistema é 100% seguro. Em caso de vazamento de dados, notificaremos você conforme exigido por lei."
            }
          ]
        },
        {
          id: "2-7",
          heading: "2.7. Retenção de Dados",
          blocks: [
            {
              kind: "paragraph",
              text: "Mantemos seus dados pelo tempo necessário para prestar o serviço ou conforme exigido por lei:"
            },
            {
              kind: "list",
              items: [
                "Dados da conta: enquanto sua conta estiver ativa. Ao excluir a conta, os dados são apagados na hora, exceto os casos listados abaixo.",
                "Dados de Uso: enquanto sua conta estiver ativa.",
                "Registros de Consentimento: mantidos conforme exigido por lei (até 5 anos).",
                "Cópias de segurança (backups): podem manter dados excluídos por um prazo limitado, até serem substituídas. [A CONFIRMAR: prazo de rotação dos backups]"
              ]
            },
            {
              kind: "paragraph",
              text: "Você pode solicitar a exclusão de dados a qualquer momento (veja a Seção 3 — Direitos do Titular)."
            }
          ]
        },
        {
          id: "2-8",
          heading: "2.8. Cookies e Tecnologias de Rastreamento",
          blocks: [
            { kind: "paragraph", text: "Usamos cookies para:" },
            {
              kind: "list",
              items: [
                "Manter você conectado.",
                "Recordar suas preferências.",
                "Analisar uso da plataforma, por meio do Google Analytics, somente após seu aceite. O identificador da sua conta é enviado ao Google nesse caso."
              ]
            },
            {
              kind: "paragraph",
              text: "Você pode desligar a análise a qualquer momento em Configurações → Privacidade no app. Também pode desabilitar cookies nas configurações do navegador, mas isso pode afetar a funcionalidade da plataforma."
            },
            { kind: "paragraph", text: "No site www.zenrep.com.br (sem login)" },
            {
              kind: "paragraph",
              text: "O Google Analytics só é carregado se você aceitar os cookies de análise. A finalidade é entender como o site é usado e se ele leva pessoas ao app. A base legal é o consentimento (LGPD, art. 7º, I)."
            },
            {
              kind: "list",
              items: [
                "Dados coletados: páginas visitadas, cliques nos links que levam ao app e em links externos, rolagem da página, origem da visita (incluindo parâmetros de campanha), dados do navegador e do aparelho, localização aproximada, um identificador aleatório em cookie e um identificador de instalação do Firebase guardado no navegador.",
                "Não enviamos seu nome, e-mail nem qualquer texto que você digite.",
                "O Google trata esses dados em nosso nome e pode processá-los em servidores fora do Brasil (LGPD, art. 33).",
                "Sua escolha fica guardada em um cookie no seu navegador por 12 meses. Os cookies de análise também duram até 12 meses, e os dados no Google Analytics são mantidos por até 14 meses."
              ]
            },
            {
              kind: "paragraph",
              text: "Para mudar de ideia, use \"Preferências de cookies\" no rodapé do site. A revogação interrompe a coleta e apaga os cookies de análise e esse identificador de instalação, mas não apaga o que já foi enviado. Você pode pedir a exclusão por privacidade@zenrep.com.br. Como o site não identifica o visitante, pode não ser possível localizar os seus dados."
            }
          ]
        },
        {
          id: "2-9",
          heading: "2.9. Crianças e Adolescentes",
          blocks: [
            {
              kind: "paragraph",
              text: "A ZenRep é destinada exclusivamente a maiores de 18 anos e não coleta intencionalmente dados de crianças e adolescentes. No cadastro, pedimos a data de nascimento e não criamos contas para menores de 18 anos. Se identificarmos uma conta de menor, ela será encerrada e os dados apagados, salvo o que a lei obrigar a guardar (LGPD, art. 16).",
            },
            {
              kind: "paragraph",
              text: "Usamos a data de nascimento e a faixa etária apenas para confirmar que você tem 18 anos ou mais. Se qualquer uma delas indicar menor de idade, a conta não será criada ou será suspensa.",
            },
            {
              kind: "paragraph",
              text: "Pais e responsáveis que souberem de uma conta de menor podem avisar e pedir a exclusão dos dados por privacidade@zenrep.com.br.",
            },
          ],
        }
      ]
    },
    {
      id: "direitos",
      title: "3. Direitos do Titular dos Dados",
      subsections: [
        {
          id: "3-0",
          heading: "Direitos garantidos",
          blocks: [
            {
              kind: "paragraph",
              text: "Conforme LGPD (Arts. 17-22), você tem os seguintes direitos em relação aos seus dados:"
            }
          ]
        },
        {
          id: "3-1",
          heading: "3.1. Direito de Acesso",
          blocks: [
            {
              kind: "paragraph",
              text: "Você tem o direito de acessar todos os dados que possuímos sobre você. Pode fazer isso:"
            },
            {
              kind: "list",
              items: [
                "Diretamente na plataforma (Configurações > Meus Dados).",
                "Enviando solicitação para privacidade@zenrep.com.br."
              ]
            }
          ]
        },
        {
          id: "3-2",
          heading: "3.2. Direito de Correção",
          blocks: [
            {
              kind: "paragraph",
              text: "Você pode corrigir dados incorretos ou incompletos:"
            },
            {
              kind: "list",
              items: [
                "Atualizando diretamente na plataforma.",
                "Solicitando correção por email."
              ]
            }
          ]
        },
        {
          id: "3-3",
          heading: "3.3. Direito de Exclusão (Direito ao Esquecimento)",
          blocks: [
            {
              kind: "paragraph",
              text: "Você pode solicitar a exclusão de seus dados em qualquer momento, pelo caminho Configurações → Excluir conta no app. Mantemos apenas:"
            },
            {
              kind: "list",
              items: [
                "Dados obrigatórios por lei (fiscal, contábil, criminal).",
                "Dados necessários para cumprir obrigações contratuais."
              ]
            }
          ]
        },
        {
          id: "3-4",
          heading: "3.4. Direito de Portabilidade",
          blocks: [
            {
              kind: "paragraph",
              text: "Você pode solicitar seus dados em formato estruturado, legível e transmissível para outro controlador. Forneceremos em formato CSV, JSON ou similar."
            }
          ]
        },
        {
          id: "3-5",
          heading: "3.5. Direito de Revogação de Consentimento",
          blocks: [
            {
              kind: "paragraph",
              text: "Pode revogar consentimento a qualquer momento nas configurações de privacidade ou por email. A revogação não afeta processamento anterior."
            }
          ]
        },
        {
          id: "3-6",
          heading: "3.6. Direito de Oposição",
          blocks: [
            {
              kind: "paragraph",
              text: "Pode se opor ao processamento de dados para fins de marketing. Pare de receber emails promocionais nas configurações ou solicitando por email."
            }
          ]
        },
        {
          id: "3-7",
          heading: "3.7. Direito a Não Sofrer Decisões Automatizadas",
          blocks: [
            {
              kind: "paragraph",
              text: "A ZENREP não toma decisões exclusivamente automatizadas (sem análise humana) que afetem seus direitos significativamente."
            }
          ]
        },
        {
          id: "3-8",
          heading: "3.8. Como Exercer Seus Direitos",
          blocks: [
            {
              kind: "paragraph",
              text: "Para exercer qualquer direito listado acima:"
            },
            {
              kind: "list",
              items: [
                "Envie solicitação para: privacidade@zenrep.com.br.",
                "Inclua: seu nome, email cadastrado e descrição clara do direito que deseja exercer.",
                "Prazo de resposta: até 15 (quinze) dias úteis. Prorrogável por mais 15 dias se complexo.",
                "Poderá ser solicitada identificação para validar sua identidade."
              ]
            }
          ]
        }
      ]
    },
    {
      id: "conformidade",
      title: "4. Conformidade com a LGPD",
      subsections: [
        {
          id: "4-1",
          heading: "4.1. Princípios da LGPD Aplicados",
          blocks: [
            {
              kind: "paragraph",
              text: "A ZENREP segue os 10 princípios estabelecidos pela LGPD (Art. 6º):"
            },
            {
              kind: "list",
              items: [
                "1. Finalidade — dados processados para finalidade específica, explícita e legítima informada no momento da coleta.",
                "2. Adequação — compatibilidade entre finalidade comunicada e práticas de tratamento.",
                "3. Necessidade — limitação ao mínimo indispensável para atingir a finalidade.",
                "4. Consentimento — consentimento livre, informado e específico.",
                "5. Acesso — titulares têm acesso facilitado a informações sobre o processamento.",
                "6. Integridade — proteção contra acessos não autorizados ou situações acidentais.",
                "7. Não Discriminação — proibição de discriminação baseada em processamento de dados.",
                "8. Qualidade — mantemos dados precisos, claros, relevantes e atualizados.",
                "9. Transparência — informações claras, precisas e facilmente acessíveis sobre o processamento.",
                "10. Segurança — proteção técnica e administrativa adequadas contra riscos."
              ]
            }
          ]
        },
        {
          id: "4-2",
          heading: "4.2. Processamento Terceirizado",
          blocks: [
            {
              kind: "paragraph",
              text: "Quando contratamos terceiros para processar dados, celebramos Contrato de Processamento de Dados estabelecendo:"
            },
            {
              kind: "list",
              items: [
                "Obrigações de confidencialidade.",
                "Restrição de uso dos dados.",
                "Requisitos de segurança.",
                "Obrigação de responder a direitos dos titulares.",
                "Responsabilidade por violações."
              ]
            }
          ]
        },
        {
          id: "4-3",
          heading: "4.3. Notificação de Incidentes",
          blocks: [
            {
              kind: "paragraph",
              text: "Em caso de vazamento ou violação de dados:"
            },
            {
              kind: "list",
              items: [
                "Notificaremos a ANPD (Autoridade Nacional de Proteção de Dados) sem demora injustificada.",
                "Notificaremos você se houver risco à sua privacidade.",
                "Forneceremos detalhes do incidente, dados afetados e medidas mitigadoras."
              ]
            }
          ]
        },
        {
          id: "4-4",
          heading: "4.4. Jurisdição e Legislação Aplicável",
          blocks: [
            {
              kind: "paragraph",
              text: "Esta Política de Privacidade é regida pelas leis brasileiras, especialmente:"
            },
            {
              kind: "list",
              items: [
                "Lei Geral de Proteção de Dados (LGPD) — Lei nº 13.709/2018.",
                "Código de Defesa do Consumidor (CDC) — Lei nº 8.078/1990.",
                "Normas e regulamentações aplicáveis no Brasil."
              ]
            }
          ]
        }
      ]
    },
    {
      id: "contato",
      title: "5. Informações de Contato",
      subsections: [
        {
          id: "5-1",
          heading: "5.1. Suporte ao Usuário",
          blocks: [
            {
              kind: "paragraph",
              text: "Para dúvidas gerais sobre a plataforma:"
            },
            {
              kind: "list",
              items: [
                "Email: suporte@zenrep.com.br",
                "Horário: Segunda a Sexta, 9h às 18h (Brasília)."
              ]
            }
          ]
        },
        {
          id: "5-2",
          heading: "5.2. Privacidade e Proteção de Dados",
          blocks: [
            {
              kind: "paragraph",
              text: "Para exercer direitos sobre seus dados ou relatar violações:"
            },
            {
              kind: "list",
              items: [
                "Email: privacidade@zenrep.com.br",
                "Email do DPO: dpo@zenrep.com.br"
              ]
            }
          ]
        },
        {
          id: "5-3",
          heading: "5.3. Autoridade Reguladora",
          blocks: [
            { kind: "paragraph", text: "Para denúncias de violações da LGPD:" },
            {
              kind: "list",
              items: [
                "Autoridade Nacional de Proteção de Dados (ANPD).",
                "Site: www.anpd.gov.br",
                "Email: ouvidoria@anpd.gov.br"
              ]
            }
          ]
        }
      ]
    },
    {
      id: "finais",
      title: "6. Disposições Finais",
      subsections: [
        {
          id: "6-1",
          heading: "6.1. Alterações desta Política",
          blocks: [
            {
              kind: "paragraph",
              text: "Reservamos o direito de atualizar esta Política. Alterações significativas serão comunicadas por email. Seu uso contínuo da plataforma após notificação constitui aceitação das mudanças."
            }
          ]
        },
        {
          id: "6-2",
          heading: "6.2. Vigência",
          blocks: [
            {
              kind: "paragraph",
              text: "Estes Termos de Uso e Política de Privacidade entram em vigor na data de sua publicação e permanecem válidos enquanto você usar a plataforma."
            }
          ]
        },
        {
          id: "6-3",
          heading: "6.3. Integralidade",
          blocks: [
            {
              kind: "paragraph",
              text: "Este documento constitui o acordo integral entre você e a ZENREP quanto a Termos de Uso e Proteção de Dados."
            }
          ]
        },
        {
          id: "6-4",
          heading: "6.4. Severabilidade",
          blocks: [
            {
              kind: "paragraph",
              text: "Se qualquer disposição for declarada inválida, as demais permanecerão em vigor."
            }
          ]
        },
        {
          id: "6-5",
          heading: "6.5. Consentimento Final",
          blocks: [
            {
              kind: "paragraph",
              text: "Ao criar sua conta na ZENREP, você confirma:"
            },
            {
              kind: "list",
              items: [
                "Ter lido e entendido esta Política de Privacidade.",
                "Consentir com o processamento de seus dados conforme descrito.",
                "Ter 18 anos ou mais.",
                "Fornecer informações precisas e atualizadas.",
                "Reconhecer as isenções de responsabilidade sobre saúde e segurança."
              ]
            }
          ]
        }
      ]
    }
  ]
};

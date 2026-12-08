/**
 * Conteúdo dos documentos legais (Termos de Uso e Política de Privacidade),
 * estruturado a partir de `zenrep_Termos_Uso_Privacidade_LGPD`.
 *
 * Apenas dados — o `.tsx` apenas desenha a partir deste modelo. Campos de
 * contato/identificação ainda não definidos estão marcados com `[A PREENCHER]`.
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
const LAST_UPDATED = "Maio de 2026";
const VERSION = "Versão 1.0 · Maio 2026";

export const termsOfUseContent: LegalDocumentContent = {
  eyebrow: "documento legal",
  title: "Termos de Uso",
  lastUpdated: LAST_UPDATED,
  version: VERSION,
  intro: [{ kind: "paragraph", text: LGPD_REFERENCE }],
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
              kind: "list",
              items: [
                "Ser maior de 18 (dezoito) anos de idade ou ter consentimento de responsável legal.",
                "Possuir capacidade legal para firmar contratos.",
                "Não estar proibido por lei de usar os serviços.",
                "Aceitar os termos de forma voluntária e consciente."
              ]
            }
          ]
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
              text: 'A ZENREP é oferecida "no estado em que se encontra". Na máxima extensão permitida pela lei, a ZENREP não se responsabiliza por:'
            },
            {
              kind: "list",
              items: [
                "Danos diretos, indiretos, incidentais ou consequenciais.",
                "Lucros cessantes ou perda de dados.",
                "Interrupções ou falhas no serviço.",
                "Acesso não autorizado a seus dados."
              ]
            }
          ]
        },
        {
          id: "1-6",
          heading: "1.6. Modificação dos Termos",
          blocks: [
            {
              kind: "paragraph",
              text: "Reservamos o direito de modificar estes Termos a qualquer momento. Alterações significativas serão comunicadas via email ou notificação na plataforma. Seu uso contínuo após as alterações constitui aceitação dos novos termos."
            }
          ]
        },
        {
          id: "1-7",
          heading: "1.7. Encerramento de Conta",
          blocks: [
            {
              kind: "paragraph",
              text: "Você pode encerrar sua conta a qualquer momento através das configurações da plataforma. A ZENREP pode encerrar sua conta se violar estes termos. Ao encerrar, você perde acesso aos dados e conteúdo salvo, conforme política de retenção descrita na Política de Privacidade."
            }
          ]
        }
      ]
    }
  ]
};

export const privacyPolicyContent: LegalDocumentContent = {
  eyebrow: "documento legal",
  title: "Política de Privacidade",
  lastUpdated: LAST_UPDATED,
  version: VERSION,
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
                "Controlador de Dados: ZENREP",
                "CNPJ: [A PREENCHER]",
                "Endereço: [A PREENCHER]",
                "Email de Contato: contato@zenrep.com.br",
                "Encarregado de Proteção de Dados (DPO): [A PREENCHER]",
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
            { kind: "list", items: ["Nome completo", "Endereço de email"] },
            {
              kind: "paragraph",
              text: "b) Dados de Saúde (Sensível — Consentimento Explícito Obrigatório)"
            },
            {
              kind: "paragraph",
              text: 'Conforme Lei Geral de Proteção de Dados (LGPD, art. 11), os seguintes dados de saúde são considerados "sensíveis" e requerem consentimento explícito e específico:'
            },
            {
              kind: "list",
              items: [
                "Informações sobre limitações físicas (lesões, inflamações, restrições articulares).",
                "Condições médicas que podem afetar o exercício (asma, hipertensão, diabetes, etc.).",
                "Histórico de cirurgias ou procedimentos médicos.",
                "Medicações em uso.",
                "Alergias relevantes para a prática de exercícios."
              ]
            },
            { kind: "paragraph", text: "c) Dados Físicos (Não-Sensível)" },
            { kind: "list", items: ["Altura (em cm).", "Peso (em kg)."] },
            { kind: "paragraph", text: "d) Dados de Uso da Plataforma" },
            {
              kind: "list",
              items: [
                "Histórico de treinos realizados.",
                "Progresso e resultados.",
                "Preferências de treino.",
                "Data e hora de acesso."
              ]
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
            { kind: "paragraph", text: "Dados de Saúde (Sensíveis)" },
            {
              kind: "list",
              items: [
                "Consentimento explícito e específico (Art. 11, LGPD).",
                "Processamento para proteção à saúde do titular."
              ]
            },
            { kind: "paragraph", text: "Dados Físicos e de Uso" },
            {
              kind: "list",
              items: [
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
                "Personalizar programas de treino conforme seu perfil físico e limitações.",
                "Adaptabilidade de treinos com base em dados de saúde.",
                "Acompanhar seu progresso.",
                "Enviar notificações sobre treinos e atualizações.",
                "Melhorar algoritmos de recomendação.",
                "Cumprir obrigações legais e regulatórias.",
                "Responder a solicitações de suporte."
              ]
            },
            {
              kind: "note",
              text: "IMPORTANTE: Sua saúde é prioridade. Os dados de saúde nunca serão compartilhados com terceiros sem seu consentimento explícito e, mesmo assim, apenas para fins de pesquisa anônima (se consentido)."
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
              text: "Somente se você consentir e apenas para os fins específicos. Exemplos:"
            },
            {
              kind: "list",
              items: [
                "Plataforma de pagamento (para processamento de assinatura).",
                "Serviço de armazenamento em nuvem.",
                "Ferramentas de análise (dados agregados e anônimos)."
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
                "Criptografia de dados sensíveis em repouso.",
                "Autenticação de dois fatores (2FA) opcional.",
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
                "Dados de Identificação: enquanto sua conta estiver ativa + 12 meses após encerramento (para conformidade fiscal).",
                "Dados de Saúde: enquanto sua conta estiver ativa; deletados em até 30 dias após encerramento.",
                "Dados de Uso: enquanto sua conta estiver ativa; agregados e anonimizados após 12 meses.",
                "Registros de Consentimento: mantidos conforme exigido por lei (até 5 anos)."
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
          heading: "2.8. Consentimento para Dados Sensíveis",
          blocks: [
            {
              kind: "paragraph",
              text: 'Conforme LGPD (Art. 11), dados de saúde são "sensíveis" e requerem consentimento explícito e específico. Você fornecerá consentimento separado durante o cadastro ao preencher informações sobre:'
            },
            {
              kind: "list",
              items: [
                "Limitações físicas.",
                "Condições médicas.",
                "Histórico de lesões."
              ]
            },
            {
              kind: "paragraph",
              text: "O consentimento pode ser revogado a qualquer momento nas configurações de privacidade. Ao revogar, seus dados de saúde serão deletados, podendo afetar a personalização dos treinos."
            }
          ]
        },
        {
          id: "2-9",
          heading: "2.9. Cookies e Tecnologias de Rastreamento",
          blocks: [
            { kind: "paragraph", text: "Usamos cookies para:" },
            {
              kind: "list",
              items: [
                "Manter você conectado.",
                "Recordar suas preferências.",
                "Analisar uso da plataforma (dados agregados e anônimos)."
              ]
            },
            {
              kind: "paragraph",
              text: "Você pode desabilitar cookies nas configurações do navegador, mas isso pode afetar a funcionalidade da plataforma."
            }
          ]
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
              text: "Você pode solicitar a exclusão de seus dados em qualquer momento, exceto:"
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
                "4. Consentimento — consentimento livre, informado e específico, especialmente para dados sensíveis.",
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
          heading: "4.2. Avaliação de Impacto (AIPD)",
          blocks: [
            {
              kind: "paragraph",
              text: "A ZENREP realizou Análise de Impacto à Proteção de Dados considerando o processamento de dados sensíveis de saúde. Implementou medidas de mitigação de riscos conforme Art. 38 da LGPD."
            }
          ]
        },
        {
          id: "4-3",
          heading: "4.3. Processamento Terceirizado",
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
          id: "4-4",
          heading: "4.4. Notificação de Incidentes",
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
          id: "4-5",
          heading: "4.5. Jurisdição e Legislação Aplicável",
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
                "Chat: disponível dentro da plataforma.",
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
                "Ter 18 anos ou ter autorização do responsável.",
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

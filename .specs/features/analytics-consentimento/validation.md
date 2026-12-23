# Analytics com consentimento — Validação (3ª e última rodada)

**Data**: 2026-12-23
**Spec**: `.specs/features/analytics-consentimento/spec.md`
**Diff**: `origin/main..HEAD` (até 7a35518)
**Verificador**: sub-agente independente (autor ≠ verificador)
**Result**: FAIL

Não há envio de dados sem aceite em nenhum cenário testado. O FAIL vem de dois desvios literais de AC, ambos de baixa gravidade. Como é a última rodada do ciclo, a decisão é do usuário.

## Tarefas

T1 a T13 marcadas como concluídas.

## Lacunas abertas

1. **Baixa: com duas abas, aceitar de novo pode não voltar a medir (Medir AC 2).** Com a aba A aberta, revogar na B, recarregar a B e aceitar de novo: nenhuma instalação é registrada e nenhum `page_view` sai, até A ser fechada ou recarregada. Causa: `deleteDatabase` (`src/lib/analytics/client.ts:69`, chamado em toda carga sem aceite) fica pendente enquanto A mantém o banco aberto, e as aberturas seguintes entram na fila. Presente desde b1dcee7; não foi vista na 2ª rodada. Afeta só a medição, não a privacidade.
2. **Baixa: revogação sem conexão não apaga a instalação com a aba aberta (Medir AC 9, "sem recarregar a página").** Coleta para e cookies somem na hora. O identificador local só é apagado quando a aba fecha ou recarrega (conferido nos dois casos: após fechar, banco ausente). Nenhuma requisição é feita, nem depois de a conexão voltar, então o registro no Google não é excluído. A spec não prevê exceção para offline.

**Opções**: (a) corrigir as duas de uma vez, apagando os registros do object store em vez de excluir o banco, só quando o banco existir (não testado); ou (b) registrar as duas como exceções na spec, o que as transforma em limitação aceita.

## Lacunas das rodadas anteriores

| Lacuna | Situação | Evidência no navegador |
| ------ | -------- | ---------------------- |
| Endereço completo enviado ao Google | Corrigida | `dl` e `dr` só com `utm_*` em `page_view`, `web_app_click` e `user_engagement` |
| Instalação não apagada (registro pendente, recarga) | Corrigida | DELETE após revogar com rede lenta |
| Segunda aba registrava instalação nova após revogar | Corrigida | Voltar à aba A não gera requisição |
| Referrer de app Android virava `null` | Corrigida | `lib/analytics/client.test.ts:151` (só teste) |
| Mutante "apaga mesmo após novo aceite" | Corrigido | Mutante 19 morto |

## Limitações aceitas (não violam AC)

- Aceitar de novo na mesma página reaproveita o `cid` anterior.
- "Aceitar todos" grava Funcionais e Marketing, sem ferramenta hoje; escolha do usuário.
- Janela sem foco segue até voltar o foco (não testado no navegador).
- Ajustes do console GA4 não podem ser verificados daqui.

## Critérios de aceite

Caminhos relativos a `src/`. BT = `components/consent/ConsentBanner.test.tsx`, AT = `components/consent/AnalyticsBridge.test.tsx`, CT = `lib/analytics/client.test.ts`, ST = `lib/consent/consentStore.test.ts`, RT = `lib/consent/consent.test.ts`, LT = `content/legal.test.ts`, YT = `app/layout.test.tsx`.

| AC | Evidência (file:line e asserção) | Resultado |
| -- | -------------------------------- | --------- |
| Escolher 1 | BT:40 três botões; YT:24 `arrayContaining([ConsentBanner,...])` | PASS |
| Escolher 2 | BT:40 `className toBe` | PASS |
| Escolher 3 | Sem teste; `app/globals.css:85` `position:sticky` | Só leitura de código |
| Escolher 4 | BT:66 `checked`/`disabled` | PASS |
| Escolher 5 | ST:23 `Max-Age=31536000`, versão, data; BT:53 | PASS |
| Escolher 6 | BT:60 `banner() toBeNull` | PASS |
| Escolher 7 | RT:22 `toBeNull` | PASS |
| Escolher 8 | RT:34 `toBeNull` | PASS |
| Escolher 9 | BT:73 reabre marcado; YT:29 botão no rodapé | PASS |
| Escolher 10 | BT:102 e BT:111 | PASS |
| Escolher 11 | BT:85 `toEqual([])` | PASS |
| Medir 1 | CT:58 `loaded not.toHaveBeenCalled`; AT:44 | PASS |
| Medir 2 | AT:52, AT:87 | FAIL em uma sequência com duas abas (lacuna 1) |
| Medir 3 (texto novo) | CT:85 `toHaveBeenLastCalledWith({page_location, page_referrer})`; AT:67 | PASS |
| Medir 4 | AT:108 `toEqual([expected])` | PASS |
| Medir 5 | AT:108 | PASS |
| Medir 6 | CT:65 `cookie_domain: "none"` | PASS |
| Medir 7 | CT:65 sinais e anúncios `false` | PASS |
| Medir 8 | CT:65 `setUserId not.toHaveBeenCalled`; CT:85 | PASS |
| Medir 9 | CT:105, CT:121, CT:132, CT:140, CT:159, CT:166 | FAIL sem conexão (lacuna 2) |
| Medir 10 | CT:187 `resolves.toBe(false)` | PASS |
| Medir 11 | CT:195; BT:121 | PASS |
| Política 1 | LT:21 `toContain` | PASS |
| Política 2 | BT:40 `href` | PASS |
| Política 3 | LT:21 | PASS |

## Casos de borda

- Cookies bloqueados: coberto (`lib/consent/consentStore.test.ts:71`).
- Escolha mudada em outra aba: coberto (`consentStore.test.ts:49` e `:62`).

## Sensor de discriminação

Worktree temporário no scratchpad, removido ao final; suíte completa por mutante.

| # | Local | Falha injetada | Resultado |
| - | ----- | -------------- | --------- |
| 1 | `lib/consent/consent.ts:22` | ignora a versão | Morto |
| 2 | `lib/analytics/client.ts:94` | ignora revogação com SDK em voo | Morto |
| 3 | `lib/analytics/client.ts:121` | `disable` não para o `log` | Morto |
| 4 | `components/consent/AnalyticsBridge.tsx:28` | revogação não chama `disable` | Morto |
| 5 | `components/consent/AnalyticsBridge.tsx:37` | reaceite sem `page_view` | Morto |
| 6 | `lib/consent/consentStore.ts:46` | sem releitura em `visibilitychange` | Morto |
| 7 | `app/layout.tsx:87` | aviso fora do layout | Morto |
| 8 | `app/layout.tsx:88` | ponte fora do layout | Morto |
| 9 | `components/layout/SiteFooter.tsx:32` | rodapé sem botão | Morto |
| 10 | `lib/analytics/client.ts:39` | endereço com query completa | Morto |
| 11 | `lib/analytics/client.ts:99` | sem filtro antes de iniciar | Morto |
| 12 | `lib/analytics/client.ts:53` | `setPage` não atualiza o SDK | Morto |
| 13 | `lib/analytics/client.ts:47` | referrer sem filtro | Morto |
| 14 | `lib/analytics/client.ts:83` | sem apagar local quando falha | Morto |
| 15 | `lib/analytics/client.ts:130` | sem apagar local na recarga | Morto |
| 16 | `lib/analytics/client.ts:126` | `disable` não apaga a instalação | Morto |
| 17 | `lib/analytics/client.ts:81` | não espera o registro | Morto |
| 18 | `lib/analytics/client.ts:81` | volta a pedir token ao revogar | Morto |
| 19 | `lib/analytics/client.ts:82` | apaga mesmo após novo aceite | Morto |
| 20 | `lib/analytics/client.ts:111` | não guarda o registro ao ligar | Morto |
| 21 | `lib/analytics/client.ts:112` | rejeição do registro sem tratamento | Sobreviveu (quase equivalente) |
| 22 | `lib/analytics/client.ts:127` | não limpa o registro após revogar | Sobreviveu (quase equivalente) |
| 23 | `lib/analytics/client.ts:42` | referrer de app Android vira `null` | Morto |

Resultado: 21 de 23 mortos. Os mutantes 21 e 22 não mudam comportamento coberto por AC (higiene de promessa e de estado) e não contam como lacuna.

## Gate

- `npm test`: 67 passaram, 0 falharam, 0 pulados (rodadas anteriores: 54 e 64).
- `npm run lint`: sem erros.
- `npm run build`: a primeira execução parou no aviso de segurança do Next.js; a segunda passou. O Next.js 16.4.3 segue com vulnerabilidade conhecida (nada foi atualizado).

## Verificação no navegador

Chrome headless, build com configuração falsa em `localhost`; coleta e Firebase respondidos localmente, só o `gtag.js` veio do Google. Sem medição otimizada de uma propriedade real, sem HTTPS e sem DebugView.

## Qualidade do código

Mudanças restritas à feature, AD-001 respeitada. A alteração não commitada em `src/content/legal.ts` não faz parte desta validação e não foi tocada.

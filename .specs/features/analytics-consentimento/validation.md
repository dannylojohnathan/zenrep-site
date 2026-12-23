# Analytics com consentimento — Validação (4ª rodada, autorizada pelo usuário)

**Data**: 2026-12-23
**Spec**: `.specs/features/analytics-consentimento/spec.md`
**Diff**: `origin/main..HEAD` (até 51fd430)
**Verificador**: sub-agente independente (autor ≠ verificador)
**Result**: PASS

As duas lacunas da 3ª rodada foram corrigidas e conferidas no Chrome com IndexedDB real. Nenhuma lacuna de AC aberta.

## Tarefas

T1 a T14 marcadas como concluídas.

## Correções conferidas no navegador

| Cenário | Resultado |
| ------- | --------- |
| Duas abas: revogar na B, recarregar, aceitar de novo, A aberta | POST de instalação e `page_view`; volta a medir |
| Revogar sem conexão com a aba aberta | Registros locais apagados na hora; nenhuma requisição, nem ao reconectar |
| Nunca aceitou (visita, recusa, recargas) | Nenhum banco criado; ao aceitar depois, o Firebase inicia e mede |
| Aceite direto na primeira visita | Mede normalmente |
| Revogar 0,8s depois do aceite, rede lenta | DELETE e registros vazios |
| Segunda aba voltando após revogação | Nenhuma requisição |
| Endereço com `email` e `gclid`, referrer com `token` | `dl` e `dr` só com `utm_*` |
| Armazenamento bloqueado no Chrome | Página e aviso funcionam, sem exceção |

## Limitações (não violam AC)

- Revogar sem conexão apaga o identificador no navegador, mas o registro no Google não recebe o pedido de exclusão, pois não há nova tentativa. O mesmo vale quando o identificador é apagado numa carga posterior sem escolha válida.
- Aceitar de novo na mesma página reaproveita o `cid` anterior.
- "Aceitar todos" grava Funcionais e Marketing, sem ferramenta hoje; escolha do usuário.
- Janela sem foco segue até voltar o foco (não testado no navegador).
- Em tela de 360x640 o aviso ocupa 221 px (cerca de um terço da altura), sem cobrir o fim da página.
- Ajustes do console GA4 (retenção, medição otimizada) não podem ser verificados daqui.

## Critérios de aceite

Caminhos relativos a `src/`. BT = `components/consent/ConsentBanner.test.tsx`, AT = `components/consent/AnalyticsBridge.test.tsx`, CT = `lib/analytics/client.test.ts`, ST = `lib/consent/consentStore.test.ts`, RT = `lib/consent/consent.test.ts`, LT = `content/legal.test.ts`, YT = `app/layout.test.tsx`.

| AC | Evidência (file:line e asserção) | Resultado |
| -- | -------------------------------- | --------- |
| Escolher 1 | BT:40 três botões; YT:24 `arrayContaining([ConsentBanner,...])` | PASS |
| Escolher 2 | BT:40 `className toBe` | PASS |
| Escolher 3 | Sem teste automatizado; `app/globals.css:85` `position:sticky`; no Chrome, sem modal e rodapé clicável com o aviso aberto em 1280x800 e 360x640 | PASS (verificado no navegador) |
| Escolher 4 | BT:66 `checked`/`disabled` | PASS |
| Escolher 5 | ST:23 `Max-Age=31536000`, versão, data; BT:53 | PASS |
| Escolher 6 | BT:60 `banner() toBeNull` | PASS |
| Escolher 7 | RT:22 `toBeNull` | PASS |
| Escolher 8 | RT:34 `toBeNull` | PASS |
| Escolher 9 | BT:73 reabre marcado; YT:29 botão no rodapé | PASS |
| Escolher 10 | BT:102 e BT:111 | PASS |
| Escolher 11 | BT:85 `toEqual([])` | PASS |
| Medir 1 | CT:77 `loaded not.toHaveBeenCalled`; AT:44 | PASS |
| Medir 2 | AT:52, AT:87 | PASS |
| Medir 3 (texto novo) | CT:104 `toHaveBeenLastCalledWith({page_location, page_referrer})`; AT:67 | PASS |
| Medir 4 | AT:108 `toEqual([expected])` | PASS |
| Medir 5 | AT:108 | PASS |
| Medir 6 | CT:84 `cookie_domain: "none"` | PASS |
| Medir 7 | CT:84 sinais e anúncios `false` | PASS |
| Medir 8 | CT:84 `setUserId not.toHaveBeenCalled`; CT:104 | PASS |
| Medir 9 | CT:124, CT:140, CT:151, CT:159, CT:178 `records(db) toBe(0)`, CT:186, CT:195 | PASS |
| Medir 10 | CT:216 `resolves.toBe(false)` | PASS |
| Medir 11 | CT:224; BT:121 | PASS |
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
| 2 | `lib/analytics/client.ts:107` | ignora revogação com SDK em voo | Morto |
| 3 | `lib/analytics/client.ts:134` | `disable` não para o `log` | Morto |
| 4 | `components/consent/AnalyticsBridge.tsx:28` | revogação não chama `disable` | Morto |
| 5 | `components/consent/AnalyticsBridge.tsx:37` | reaceite sem `page_view` | Morto |
| 6 | `lib/consent/consentStore.ts:46` | sem releitura em `visibilitychange` | Morto |
| 7 | `app/layout.tsx:87` | aviso fora do layout | Morto |
| 8 | `app/layout.tsx:88` | ponte fora do layout | Morto |
| 9 | `components/layout/SiteFooter.tsx:32` | rodapé sem botão | Morto |
| 10 | `lib/analytics/client.ts:39` | endereço com query completa | Morto |
| 11 | `lib/analytics/client.ts:112` | sem filtro antes de iniciar | Morto |
| 12 | `lib/analytics/client.ts:53` | `setPage` não atualiza o SDK | Morto |
| 13 | `lib/analytics/client.ts:47` | referrer sem filtro | Morto |
| 14 | `lib/analytics/client.ts:96` | sem apagar local quando falha | Morto |
| 15 | `lib/analytics/client.ts:143` | sem apagar local na recarga | Morto |
| 16 | `lib/analytics/client.ts:139` | `disable` não apaga a instalação | Morto |
| 17 | `lib/analytics/client.ts:94` | não espera o registro | Morto |
| 18 | `lib/analytics/client.ts:94` | volta a pedir token ao revogar | Morto |
| 19 | `lib/analytics/client.ts:95` | apaga mesmo após novo aceite | Morto |
| 20 | `lib/analytics/client.ts:124` | não guarda o registro ao ligar | Morto |
| 21 | `lib/analytics/client.ts:125` | rejeição do registro sem tratamento | Sobreviveu (quase equivalente) |
| 22 | `lib/analytics/client.ts:140` | não limpa o registro após revogar | Sobreviveu (quase equivalente) |
| 23 | `lib/analytics/client.ts:42` | referrer de app Android vira `null` | Morto |
| 24 | `lib/analytics/client.ts:75` | cria o banco sem a tabela | Morto |
| 25 | `lib/analytics/client.ts:76` | erro do abort sem tratamento | Sobreviveu (quase equivalente) |
| 26 | `lib/analytics/client.ts:80` | não limpa os registros | Morto |
| 27 | `lib/analytics/client.ts:81` | mantém a conexão aberta | Sobreviveu (quase equivalente) |
| 28 | `lib/analytics/client.ts:72` | volta a excluir o banco | Morto |

Resultado: 24 de 28 mortos. Os mutantes 21, 22, 25 e 27 tratam de higiene (rejeição, estado, evento de erro e conexão) sem efeito observável em nenhum AC e não contam como lacuna.

## Gate

- `npm test`: 68 passaram, 0 falharam, 0 pulados (rodadas anteriores: 54, 64 e 67).
- `npm run lint`: sem erros.
- `npm run build`: a primeira execução parou no aviso de segurança do Next.js; a segunda passou. O Next.js 16.4.3 segue com vulnerabilidade conhecida (nada foi atualizado).

## Verificação no navegador

Chrome headless, build com configuração falsa em `localhost`; coleta e Firebase respondidos localmente, só o `gtag.js` veio do Google. Sem medição otimizada de uma propriedade real, sem HTTPS, sem DebugView e sem Safari ou Firefox.

## Qualidade do código

Mudanças restritas à feature, AD-001 respeitada. Dependência nova só de desenvolvimento (`fake-indexeddb`). A alteração não commitada em `src/content/legal.ts` não faz parte desta validação e não foi tocada.

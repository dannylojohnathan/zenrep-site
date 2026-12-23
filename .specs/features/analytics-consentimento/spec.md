# Analytics com consentimento no site — Especificação

## Problem Statement

O site www.zenrep.com.br não mede visitas nem cliques que levam ao app. O app web já usa Google Analytics 4 pelo Firebase, mas grava o consentimento no LevelBody por usuário logado; o visitante do site não tem conta, então precisa de um consentimento próprio antes de qualquer coleta (LGPD).

## Goals

- [ ] Quem aceita análise aparece no GA4, na mesma propriedade do app web, com visitas e cliques para o app.
- [ ] Quem não aceitou não gera nenhuma requisição ao Google nem cookie `_ga*`.
- [ ] O visitante aceita, recusa e muda de ideia por categoria, com o mesmo esforço para cada opção.

## Out of Scope

| Feature | Reason |
| ------- | ------ |
| Registro do consentimento anônimo no LevelBody | Decidido: a escolha fica só no navegador |
| Consent Mode com pings sem cookie | Decidido: nada é enviado sem aceite |
| Seguir o visitante do site até o cadastro no app | Cada origem tem seu aceite e seu cookie |
| Pixels de marketing e ferramentas funcionais | Nenhuma existe hoje |
| Alterações no zenrep-web, zenrep-mobile e levelbody | A feature é só do zenrep-site |
| Configuração do console GA4 e das variáveis na hospedagem | Feita pelo dono do projeto, com o passo a passo no README |

---

## Assumptions & Open Questions

| Assumption / decision | Chosen default | Rationale | Confirmed? |
| --------------------- | -------------- | --------- | ---------- |
| Onde guardar a escolha | Cookie próprio no navegador | Decisão do usuário | y |
| Antes do aceite | Nada é carregado | Decisão do usuário | y |
| Propriedade GA4 | A mesma do app web, cookie restrito ao host do site | Decisão do usuário | y |
| Formato do aviso | Por categorias: análise, funcionais, marketing | Decisão do usuário | y |
| Funcionais e marketing sem ferramenta hoje | Aparecem desligadas, com o texto "Nenhuma ferramenta ativa hoje"; ganhar uma ferramenta exige versão nova | Consentimento vale para finalidade determinada (LGPD art. 8º §4º) | n |
| App Firebase do site | O mesmo app Web do zenrep-web (mesmo measurementId); o hostname separa nos relatórios | Menos configuração | n |
| Parâmetros de campanha | Só `utm_*` seguem no endereço | Decisão do usuário | y |
| Retenção no GA4 informada na política | 14 meses | É o valor que o runbook do zenrep-web manda configurar na propriedade | n |
| Prova do consentimento | Lacuna aceita: registro só no navegador (LGPD art. 8º §2º) | Decisão do usuário; registro no LevelBody fica para depois | y |
| Validade da escolha | 12 meses, depois o aviso volta | Padrão de mercado; a LGPD não fixa prazo | n |
| Eventos | `page_view`, `store_click`, `web_app_click` | São as ações que o site tem hoje | n |
| Texto da Política de Privacidade | Redigido nesta feature, revisado pelo dono antes de publicar | É texto jurídico | n |

**Open questions:** none - all resolved or logged above.

---

## User Stories

### P1: Escolher sobre os cookies ⭐ MVP

**User Story**: Como visitante, quero decidir o que o site coleta, para navegar sem ser medido contra a minha vontade.

**Acceptance Criteria**:

1. WHILE não há escolha válida guardada, the site SHALL mostrar o aviso com os botões "Aceitar todos", "Recusar" e "Personalizar" em todas as páginas.
2. The aviso SHALL apresentar "Aceitar todos" e "Recusar" com o mesmo tamanho e o mesmo destaque visual.
3. The aviso SHALL deixar o conteúdo da página utilizável sem exigir resposta.
4. WHEN o visitante escolhe "Personalizar" THEN the site SHALL mostrar "Necessários" ligado e travado, e "Análise", "Funcionais" e "Marketing" desligados quando não há escolha anterior.
5. WHEN o visitante confirma uma escolha THEN the site SHALL gravar categorias, versão da política e data e hora em um cookie próprio por 12 meses e fechar o aviso.
6. WHEN o visitante volta com uma escolha válida THEN the site SHALL aplicar a escolha sem mostrar o aviso.
7. IF a versão guardada é diferente da versão atual THEN the site SHALL tratar o visitante como sem escolha.
8. IF o cookie da escolha está ilegível ou fora do formato THEN the site SHALL tratar o visitante como sem escolha.
9. WHEN o visitante aciona "Preferências de cookies" no rodapé THEN the site SHALL abrir o painel com a escolha atual marcada.
10. The aviso e o painel SHALL ser operáveis só pelo teclado, com nome acessível em cada controle.
11. WHEN o visitante aciona "Recusar todos" no painel THEN the site SHALL gravar a escolha sem nenhuma categoria opcional e fechar o painel.

**Independent Test**: Abrir o site em janela anônima, recusar, recarregar, reabrir pelo rodapé.

### P1: Medir só quem aceitou ⭐ MVP

**User Story**: Como dono do ZenRep, quero ver visitas e cliques de quem aceitou, para saber se o site leva pessoas ao app.

**Acceptance Criteria**:

1. WHILE a categoria "Análise" não está aceita, the site SHALL não baixar o SDK do Analytics, não fazer requisição ao Google e não gravar cookie `_ga*`.
2. WHEN "Análise" passa a aceita THEN the site SHALL ligar o GA4 e enviar um `page_view` da página atual.
3. WHILE a coleta está ligada, WHEN o caminho da URL muda the site SHALL enviar um único `page_view`, e todo evento enviado, inclusive os automáticos, SHALL levar `page_location` e `page_referrer` cuja query string mantém somente os parâmetros `utm_*`.
4. WHILE a coleta está ligada, WHEN o visitante clica em um link de loja the site SHALL enviar `store_click` com `store` igual a `app_store` ou `google_play`.
5. WHILE a coleta está ligada, WHEN o visitante clica em "Experimente na Web" the site SHALL enviar `web_app_click`.
6. The site SHALL gravar os cookies `_ga*` somente no host atual.
7. The site SHALL configurar o GA4 com sinais do Google e personalização de anúncios desligados.
8. The site SHALL não definir `user_id` nem enviar dado digitado pelo visitante.
9. WHEN o visitante retira a categoria "Análise" THEN the site SHALL parar a coleta e apagar os cookies `_ga*` do host e a instalação do Firebase sem recarregar a página.
10. IF o SDK falha ao carregar ou o navegador não é suportado THEN the site SHALL continuar funcionando sem erro visível.
11. IF falta alguma das variáveis `NEXT_PUBLIC_FIREBASE_API_KEY`, `PROJECT_ID`, `APP_ID` ou `MEASUREMENT_ID` THEN the site SHALL não mostrar o aviso nem o link do rodapé e não coletar.

**Independent Test**: Aba Network filtrada por `collect`, antes e depois de aceitar, e DebugView.

### P1: Saber o que acontece com os dados ⭐ MVP

**User Story**: Como visitante, quero que a Política de Privacidade descreva a coleta do site, para decidir informado.

**Acceptance Criteria**:

1. The Política de Privacidade SHALL descrever, para o visitante do site, a finalidade, os dados coletados, o Google como operador, a transferência internacional, a validade de 12 meses e como revogar pelo rodapé.
2. The aviso SHALL ter link para a Política de Privacidade.
3. The Política de Privacidade SHALL informar que a revogação interrompe a coleta sem apagar o que já foi enviado, o prazo de retenção no GA4, o canal privacidade@zenrep.com.br para pedir exclusão e que, sem identificação do visitante, pode não ser possível localizar os dados.

**Independent Test**: Ler a seção de cookies publicada.

---

## Edge Cases

- IF o navegador bloqueia cookies THEN the site SHALL aplicar a escolha até a página ser fechada.
- WHEN o visitante volta a uma aba cuja escolha foi mudada em outra THEN the site SHALL aplicar a escolha atual sem recarregar a página.

---

## Requirement Traceability

| Requirement ID | Story | Phase | Status |
| -------------- | ----- | ----- | ------ |
| CNS-01 | P1: Escolher (AC 1-4, 10-11) | Execute | Verified |
| CNS-02 | P1: Escolher (AC 5-9) | Execute | Verified |
| ANL-01 | P1: Medir (AC 1-3, 6-11) | Execute | Verified |
| ANL-02 | P1: Medir (AC 4-5) | Execute | Verified |
| POL-01 | P1: Política (AC 1-3) | Execute | Verified |

**Coverage:** 5 total, 5 mapped to tasks, 0 unmapped

---

## Success Criteria

- [x] Zero requisições ao Google antes do aceite, conferido na aba Network.
- [ ] Depois do aceite, `page_view` aparece no DebugView em menos de 1 minuto.
- [x] `npm run lint` e `npm run build` passam.

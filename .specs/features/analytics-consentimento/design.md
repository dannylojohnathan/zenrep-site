# Analytics com consentimento — Design

**Spec**: `.specs/features/analytics-consentimento/spec.md`
**Status**: Approved

## Architecture Overview

Um store pequeno no cliente guarda a escolha (cookie próprio). O aviso e o painel escrevem nele; uma ponte sem interface lê dele e é a única que aciona o cliente do Analytics. O SDK do Firebase só entra por `import()` depois do aceite. Nada de consentimento roda no servidor: as páginas continuam estáticas.

```mermaid
graph TD
    B[ConsentBanner / Painel] --> S[consentStore]
    F[Rodapé: Preferências de cookies] --> S
    S <--> C[(cookie zenrep_consent)]
    S --> A[AnalyticsBridge]
    P[usePathname] --> A
    K[cliques data-track] --> A
    A --> L[analyticsClient]
    L -->|import dinâmico| G[(Firebase Analytics)]
```

### Alternativas consideradas

| Abordagem | Decisão |
| --------- | ------- |
| Store próprio + ponte única | **Escolhida**: uma regra de consentimento num lugar; botões continuam Server Components |
| Context no layout e `track()` em cada botão | Recusada: transforma `StoreButtons` e as seções em Client Components |
| `@next/third-parties` / gtag no HTML, ou CMP de terceiros | Recusada: carrega script antes do aceite ou acrescenta outro fornecedor |

## Code Reuse Analysis

| Existente | Local | Uso |
| --------- | ----- | --- |
| Layout raiz | `src/app/layout.tsx` | Monta `ConsentBanner` e `AnalyticsBridge` |
| Rodapé | `src/components/layout/SiteFooter.tsx` | Recebe o botão "Preferências de cookies" |
| Botões de loja e web | `src/components/ui/StoreButtons.tsx` | Ganham atributos `data-track`, sem virar Client Component |
| Estilos `.btn`, `.pri`, `.sec-b` | `src/app/globals.css` | Botões do aviso; "Aceitar todos" e "Recusar" usam a mesma classe |
| Conteúdo legal tipado | `src/content/legal.ts` | Seções 2.5 e 2.8 |
| Regras do web app | zenrep-web, DT-56 | `send_page_view: false`, `import()` preguiçoso, limpeza de `_ga*` |

## Components

### consent model — `src/lib/consent/consent.ts`
Regras puras: `parse(raw): Choice | null` (versão, formato, 12 meses), `serialize(choice)`, `CONSENT_VERSION`, `CONSENT_MAX_AGE`.

### consentStore — `src/lib/consent/consentStore.ts`
- `subscribe`, `getSnapshot`, `getServerSnapshot` para `useSyncExternalStore` (no servidor: `"unknown"`, nada é desenhado).
- `save(categories)`, `openPanel()`, `closePanel()`, `sync()`.
- `sync()` relê o cookie em `visibilitychange` e `focus`.
- Cookie `Path=/; SameSite=Lax; Max-Age=12 meses`, `Secure` em HTTPS, sem `Domain`. Se o navegador não gravar, a escolha fica em memória.

### ConsentBanner — `src/components/consent/ConsentBanner.tsx`
Faixa fixa no rodapé da janela, sem bloquear a página, e painel com as categorias. "Recusar todos" existe no painel. O painel é um `<dialog>` nativo (teclado e foco).

### PreferencesButton — `src/components/consent/PreferencesButton.tsx`
Botão do rodapé. Não renderiza sem configuração do Firebase.

### analyticsConfig — `src/lib/analytics/config.ts`
Lê as `NEXT_PUBLIC_FIREBASE_*` por nome literal (o Next só embute assim). Devolve `null` se faltar uma das quatro; aí não há aviso, botão nem coleta.

### analyticsClient — `src/lib/analytics/client.ts`
Único importador de `firebase/*`.
- `enable(): Promise<boolean>` — `isSupported()`, `initializeAnalytics` uma vez com `send_page_view: false`, `cookie_domain: "none"`, `cookie_expires` de 12 meses, `allow_google_signals: false`, `allow_ad_personalization_signals: false`; `setAnalyticsCollectionEnabled(true)`.
- `setPage()` — define `page_location` e `page_referrer` sem query string, exceto `utm_*`, por `setDefaultEventParameters`. Vale para todo evento, inclusive os automáticos, e é aplicado antes de iniciar o SDK.
- `disable()` — desliga a coleta, apaga `_ga*` do host e a instalação do Firebase. A exclusão espera o registro pedido ao ligar, sem pedir token novo (outra aba pode já ter apagado). Sem SDK ou sem conexão, limpa os registros do IndexedDB do Firebase, sem excluir o banco (a exclusão ficaria presa enquanto uma aba o usa) e sem criá-lo.
- `log(event)` — ignorado se desligado.
- Contador de geração: um `enable` que termina depois de um `disable` não liga nada.

### AnalyticsBridge — `src/components/consent/AnalyticsBridge.tsx`
Liga e desliga conforme a categoria `ANALYTICS`; envia um `page_view` ao ligar e a cada mudança de `pathname`; um único listener de clique no `document` traduz `data-track` em `store_click` ou `web_app_click`.

## Data Models

```ts
type Category = "ANALYTICS" | "FUNCTIONAL" | "MARKETING"; // iguais às do LevelBody
interface Choice { version: string; categories: Category[]; decidedAt: string }
type AnalyticsEvent =
  | { name: "page_view"; params: { page_location: string; page_title: string } }
  | { name: "store_click"; params: { store: "app_store" | "google_play" } }
  | { name: "web_app_click"; params: Record<string, never> };
```

## Error Handling Strategy

| Cenário | Tratamento | Visitante |
| ------- | ---------- | --------- |
| `import()` falha ou navegador não suportado | `enable` devolve `false` | Nada muda |
| Bloqueador de anúncios | Sem detecção | Nada muda |
| Cookie ilegível | Tratado como sem escolha | Vê o aviso |
| Navegador bloqueia cookies | Escolha em memória | Aviso volta na próxima visita |
| Revogação com `enable` em voo | Geração descarta o resultado | Nada é enviado |
| Revogação sem conexão | Apaga o identificador local; não há nova tentativa no servidor | Nada muda |

## Risks & Concerns

| Concern | Location | Impact | Mitigation |
| ------- | -------- | ------ | ---------- |
| O projeto não tem testes | `package.json:5` | Sem gate para os ACs | Instalar Vitest + Testing Library (versões do zenrep-web) e criar `npm test` |
| `cookie_domain: "none"` não foi confirmado na documentação consultada | `src/lib/analytics/client.ts` | Cookie no domínio pai | Conferir os cookies no navegador antes de concluir |
| `deleteInstallations` faz uma requisição ao Google durante a revogação | `src/lib/analytics/client.ts` | Exceção à regra de zero requisições | É o pedido de apagar o identificador; só ocorre se o SDK já rodou |
| Fluxo web compartilhado com o app | Console GA4 | `page_view` duplicado se a medição por histórico estiver ligada | README manda desligar, como no runbook do zenrep-web |
| Medição otimizada envia rolagem e cliques de saída sozinha | Console GA4 | Mais dados que os três eventos | A política descreve; desligável no console |
| Parâmetros do endereço podem levar dado pessoal | `src/lib/analytics/client.ts` | Vazamento no `page_location` | Só `utm_*` seguem |

## Tech Decisions

| Decision | Choice | Rationale |
| -------- | ------ | --------- |
| Estado | `useSyncExternalStore`, sem biblioteca | O site não tem gerenciador de estado |
| Eventos de clique | Delegação por `data-track` | Mantém Server Components |
| `usePathname` | Sem `Suspense` | Todas as rotas são estáticas; o build confirma |
| Versão do consentimento | Constante no código | Ferramenta nova exige versão nova |

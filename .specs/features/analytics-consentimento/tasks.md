# Analytics com consentimento — Tasks

**Design**: `.specs/features/analytics-consentimento/design.md`
**Status**: Approved

## Test Coverage Matrix

> Guidelines found: `AGENTS.md` (sem regra de teste): padrão forte aplicado. O projeto não tinha testes.

| Code Layer | Required Test Type | Coverage Expectation | Location Pattern | Run Command |
| ---------- | ------------------ | -------------------- | ---------------- | ----------- |
| Regras, store e cliente | unit | 1:1 com os ACs e casos de borda | `src/**/*.test.ts` | `npm test` |
| Componentes e conteúdo legal | unit | ACs visíveis ao visitante | `src/**/*.test.tsx` | `npm test` |
| Configuração e README | none | gate de build | - | build |

## Gate Check Commands

| Gate Level | When to Use | Command |
| ---------- | ----------- | ------- |
| Quick | Tarefas com testes | `npm test` |
| Build | Configuração e fim de fase | `npm run lint && npm test && npm run build` |

## Execution Plan

### Phase 1: Base

```
T1 → T2 → T3
T1 → T4
```

### Phase 2: Interface

```
T3 → T5
T4 → T5
T5 → T6 → T7
T6 → T8
```

### Phase 3: Correções da verificação

```
T6 → T9 → T10 → T11 → T12 → T13 → T14
```

## Task Breakdown

### T1: Instalar Vitest e Testing Library e criar `npm test`

**What**: Instalar Vitest e Testing Library e criar `npm test`
**Where**: `vitest.config.mts`
**Depends on**: None
**Requirement**: -

**Done when**:

- [x] `npm test` roda e sai com código 0

**Tests**: none
**Gate**: build

---

### T2: Regras puras do consentimento

**What**: Regras puras do consentimento
**Where**: `src/lib/consent/consent.ts`
**Depends on**: T1
**Requirement**: CNS-02

**Done when**:

- [x] Cobre CNS AC 5, 7, 8 e a validade de 12 meses

**Tests**: unit
**Gate**: quick

---

### T3: Store da escolha em cookie, com releitura ao voltar à aba

**What**: Store da escolha em cookie, com releitura ao voltar à aba
**Where**: `src/lib/consent/consentStore.ts`
**Depends on**: T2
**Requirement**: CNS-02

**Done when**:

- [x] Cobre CNS AC 5, 6, 11 e os dois casos de borda

**Tests**: unit
**Gate**: quick

---

### T4: Cliente do Analytics e leitura da configuração

**What**: Cliente do Analytics e leitura da configuração
**Where**: `src/lib/analytics/client.ts`
**Depends on**: T1
**Requirement**: ANL-01

**Done when**:

- [x] Cobre ANL AC 1, 2, 6, 7, 8, 9, 10, 11

**Tests**: unit
**Gate**: quick

---

### T5: Aviso, painel por categorias e botão de preferências

**What**: Aviso, painel por categorias e botão de preferências
**Where**: `src/components/consent/ConsentBanner.tsx`
**Depends on**: T3, T4
**Requirement**: CNS-01

**Done when**:

- [x] Cobre CNS AC 1 a 4 e 9 a 11 e Política AC 2

**Tests**: unit
**Gate**: quick

---

### T6: Ponte de eventos, marcação dos botões e montagem no layout

**What**: Ponte de eventos, marcação dos botões e montagem no layout
**Where**: `src/components/consent/AnalyticsBridge.tsx`
**Depends on**: T5
**Requirement**: ANL-02

**Done when**:

- [x] Cobre ANL AC 2 a 5 e 9
- [x] `npm run build` passa

**Tests**: unit
**Gate**: build

---

### T7: Texto da Política de Privacidade sobre o visitante

**What**: Texto da Política de Privacidade sobre o visitante
**Where**: `src/content/legal.ts`
**Depends on**: T6
**Requirement**: POL-01

**Done when**:

- [x] Cobre Política AC 1 e 3

**Tests**: unit
**Gate**: quick

---

### T8: README com variáveis e ajustes no console

**What**: README com variáveis e ajustes no console
**Where**: `README.md`
**Depends on**: T6
**Requirement**: ANL-01

**Done when**:

- [x] README lista as quatro variáveis e os ajustes do GA4

**Tests**: none
**Gate**: build

---

### T9: Filtrar o endereço em todos os eventos

**What**: Filtrar o endereço em todos os eventos (correção da verificação)
**Where**: `src/lib/analytics/client.ts`
**Depends on**: T6
**Requirement**: ANL-01

**Done when**:

- [x] Teste falha sem a correção e passa com ela

**Tests**: unit
**Gate**: quick

---

### T10: Apagar a instalação do Firebase em toda revogação

**What**: Apagar a instalação do Firebase em toda revogação (correção da verificação)
**Where**: `src/lib/analytics/client.ts`
**Depends on**: T9
**Requirement**: ANL-01

**Done when**:

- [x] Teste falha sem a correção e passa com ela

**Tests**: unit
**Gate**: quick

---

### T11: Política descreve o identificador do Firebase

**What**: Política descreve o identificador do Firebase (correção da verificação)
**Where**: `src/content/legal.ts`
**Depends on**: T10
**Requirement**: POL-01

**Done when**:

- [x] Teste falha sem a correção e passa com ela

**Tests**: unit
**Gate**: quick

---

### T12: Testes para os mutantes que sobreviveram

**What**: Testes para os mutantes que sobreviveram (correção da verificação)
**Where**: `src/app/layout.test.tsx`
**Depends on**: T11
**Requirement**: CNS-01

**Done when**:

- [x] Teste falha sem a correção e passa com ela

**Tests**: unit
**Gate**: quick

---

### T13: Revogação em duas abas e origem de app Android

**What**: Não registrar instalação nova ao revogar (correção da verificação)
**Where**: `src/lib/analytics/client.ts`
**Depends on**: T12
**Requirement**: ANL-01

**Done when**:

- [x] Teste falha sem a correção e passa com ela

**Tests**: unit
**Gate**: build

---

### T14: Apagar o identificador local com o banco em uso

**What**: Limpar os registros da instalação em vez de excluir o banco
**Where**: `src/lib/analytics/client.ts`
**Depends on**: T13
**Requirement**: ANL-01

**Done when**:

- [x] Teste falha sem a correção e passa com ela

**Tests**: unit
**Gate**: build

---

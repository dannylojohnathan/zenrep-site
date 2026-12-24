# Analytics com consentimento — Contexto

**Gathered:** 2026-12-23
**Spec:** `.specs/features/analytics-consentimento/spec.md`
**Status:** Implementada e verificada

## Feature Boundary

Consentimento de cookies para visitante anônimo e GA4 no zenrep-site.

## Implementation Decisions

- Escolha do visitante guardada só no navegador; sem endpoint no backend.
- Sem aceite, nada é enviado ao Google (mesma regra ANL-02 do zenrep-web).
- Mesma propriedade GA4 do app, cookie restrito a www, aceite separado em cada origem.
- Endereço enviado ao GA4 mantém só `utm_*`.
- Aviso por categorias: análise, funcionais e marketing.

## Specific References

- zenrep-web: Notion DT-56 "Google Analytics com Consentimento" e `docs/runbooks/google-analytics.md` (origin/main).
- Categorias iguais às do LevelBody: `ANALYTICS`, `FUNCTIONAL`, `MARKETING`.
- O zenrep-web apaga `_ga*` também nos domínios pai; cookie só no host `www` não é afetado.

## Deferred Ideas

- Ligar a jornada site → cadastro (cookie em `.zenrep.com.br`).
- Registro anônimo do consentimento no LevelBody.

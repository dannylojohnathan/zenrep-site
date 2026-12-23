# STATE

## Decisions

### AD-001 — Coleta só passa pelo consentimento
- **status:** active
- **date:** 2026-12-23
- **decision:** Só `src/lib/analytics/client.ts` importa `firebase/*`. Toda ferramenta nova de coleta fica atrás de uma categoria do consentimento e exige `CONSENT_VERSION` nova.
- **reason:** LGPD: nada é coletado sem aceite para aquela finalidade.

## Handoff

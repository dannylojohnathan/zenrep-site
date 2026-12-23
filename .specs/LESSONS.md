# LESSONS - auto-maintained by scripts/lessons.py

> Machine-owned. Do NOT hand-edit. Changes are overwritten on the next `lessons.py` write.
> Canonical state lives in `.specs/lessons.json`. Edit lessons only via the script.
> promote_threshold=2 distinct features · window_days=45 · quarantine_threshold=2

## Confirmed (load these at Specify/Design)

Corroborated across multiple features. Safe to apply as guidance.

_none_

## Candidates (under observation - do NOT load as guidance yet)

Seen once or not yet corroborated. Tracked, not trusted.

### L-001 - Set URL sanitization as an analytics SDK default so custom and automatic events never send the raw address
- signal: `ac_gap` · recurrence: 1 feature(s) · scope: `analytics` · harmful: 0
- features: analytics-consentimento
- evidence: src/components/consent/AnalyticsBridge.tsx:54 Medir AC 8 (analytics)
- last seen: 2026-12-23T20:54:22Z

### L-002 - Verify revocation erases stored identifiers when the SDK is still initializing or was never loaded on this page
- signal: `ac_gap` · recurrence: 1 feature(s) · scope: `analytics` · harmful: 0
- features: analytics-consentimento
- evidence: src/lib/analytics/client.ts:75 Medir AC 9 (analytics)
- last seen: 2026-12-23T20:54:22Z

### L-003 - Test that components required by an acceptance criterion are mounted in the layout
- signal: `surviving_mutant` · recurrence: 1 feature(s) · scope: `components` · harmful: 0
- features: analytics-consentimento
- evidence: validation.md mutants 9-11 (components)
- last seen: 2026-12-23T20:54:22Z

### L-004 - State data minimization criteria for every outgoing event, not only one event type
- signal: `spec_precision_gap` · recurrence: 1 feature(s) · scope: `spec` · harmful: 0
- features: analytics-consentimento
- evidence: validation.md Medir AC 3 (spec)
- last seen: 2026-12-23T20:54:22Z

### L-005 - Test re-entry paths such as re-accept after revoke and every event used to re-read persisted state
- signal: `surviving_mutant` · recurrence: 1 feature(s) · scope: `consent` · harmful: 0
- features: analytics-consentimento
- evidence: validation.md mutants 7-8 (consent)
- last seen: 2026-12-23T20:54:25Z

### L-006 - Cleanup on revocation must not call APIs that create identifiers or contact the server when another tab already removed them
- signal: `ac_gap` · recurrence: 1 feature(s) · scope: `analytics` · harmful: 0
- features: analytics-consentimento
- evidence: src/lib/analytics/client.ts:75 Medir AC 1 (analytics)
- last seen: 2026-12-23T21:04:26Z

### L-007 - Test the opposite user action arriving while an asynchronous cleanup is still pending
- signal: `surviving_mutant` · recurrence: 1 feature(s) · scope: `consent` · harmful: 0
- features: analytics-consentimento
- evidence: validation.md mutant 18 (consent)
- last seen: 2026-12-23T21:04:26Z

### L-008 - Verify browser storage deletion with another tab or the same page still holding the database open
- signal: `ac_gap` · recurrence: 1 feature(s) · scope: `analytics` · harmful: 0
- features: analytics-consentimento
- evidence: src/lib/analytics/client.ts:69 Medir AC 2 e AC 9 (analytics)
- last seen: 2026-12-23T21:20:10Z

## Quarantined (failed when applied - ignore)

A confirmed lesson that recurred alongside failure. Kept for the maintainer to review.

_none_

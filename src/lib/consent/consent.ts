export const CATEGORIES = ["ANALYTICS", "FUNCTIONAL", "MARKETING"] as const;
export type Category = (typeof CATEGORIES)[number];

export interface Choice {
  version: string;
  categories: Category[];
  decidedAt: string;
}

/** Mude quando a política mudar ou uma ferramenta nova de coleta entrar: o aviso volta. */
export const CONSENT_VERSION = "2026-12-23";
export const CONSENT_MAX_AGE = 365 * 24 * 60 * 60;

export function serialize(choice: Choice): string {
  return encodeURIComponent(JSON.stringify(choice));
}

/** `null` = sem escolha válida: ilegível, de outra versão ou vencida. */
export function parse(raw: string, now = Date.now()): Choice | null {
  try {
    const value = JSON.parse(decodeURIComponent(raw)) as Partial<Choice> | null;
    if (value?.version !== CONSENT_VERSION || !Array.isArray(value.categories)) return null;
    if (!value.categories.every((item) => CATEGORIES.includes(item))) return null;
    const age = now - Date.parse(value.decidedAt ?? "");
    if (!(age < CONSENT_MAX_AGE * 1000)) return null;
    return value as Choice;
  } catch {
    return null;
  }
}

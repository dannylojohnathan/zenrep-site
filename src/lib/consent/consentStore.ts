import { CONSENT_MAX_AGE, CONSENT_VERSION, parse, serialize, type Category, type Choice } from "./consent";

const COOKIE = "zenrep_consent";

export interface ConsentState {
  choice: Choice | null;
  panelOpen: boolean;
}

const listeners = new Set<() => void>();
let state: ConsentState | undefined;
/** O navegador recusou o cookie: a escolha vale só enquanto a página estiver aberta. */
let memoryOnly = false;

function readCookie(): Choice | null {
  const entry = document.cookie.split("; ").find((item) => item.startsWith(`${COOKIE}=`));
  return entry ? parse(entry.slice(COOKIE.length + 1)) : null;
}

function set(next: ConsentState) {
  state = next;
  listeners.forEach((listener) => listener());
}

export function getSnapshot(): ConsentState {
  state ??= { choice: readCookie(), panelOpen: false };
  return state;
}

/** No servidor não se sabe a escolha: nada de consentimento é desenhado. */
export function getServerSnapshot(): ConsentState | null {
  return null;
}

/** Relê o cookie: outra aba pode ter mudado a escolha. */
export function sync() {
  if (memoryOnly) return;
  const current = getSnapshot();
  const choice = readCookie();
  if (JSON.stringify(choice) !== JSON.stringify(current.choice)) set({ ...current, choice });
}

export function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("focus", sync);
  document.addEventListener("visibilitychange", sync);
  return () => {
    listeners.delete(listener);
    if (listeners.size > 0) return;
    window.removeEventListener("focus", sync);
    document.removeEventListener("visibilitychange", sync);
  };
}

export function save(categories: Category[]) {
  const choice: Choice = { version: CONSENT_VERSION, categories, decidedAt: new Date().toISOString() };
  const secure = location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${COOKIE}=${serialize(choice)}; Path=/; Max-Age=${CONSENT_MAX_AGE}; SameSite=Lax${secure}`;
  memoryOnly = readCookie()?.decidedAt !== choice.decidedAt;
  set({ choice, panelOpen: false });
}

export function openPanel() {
  set({ ...getSnapshot(), panelOpen: true });
}

export function closePanel() {
  set({ ...getSnapshot(), panelOpen: false });
}

// Único módulo que importa `firebase/*` (AD-001), sempre por `import()`: nada é baixado sem aceite.
import type { Analytics } from "firebase/analytics";
import type { FirebaseApp } from "firebase/app";
import { CONSENT_MAX_AGE } from "@/lib/consent/consent";
import { analyticsConfig } from "./config";

export type AnalyticsEvent =
  | { name: "page_view"; params: { page_location: string; page_title: string } }
  | { name: "store_click"; params: { store: "app_store" | "google_play" } }
  | { name: "web_app_click"; params: Record<string, never> };

async function loadSdk() {
  const [app, analytics, installations] = await Promise.all([
    import("firebase/app"),
    import("firebase/analytics"),
    import("firebase/installations"),
  ]);
  return { ...app, ...analytics, ...installations };
}

let sdk: Awaited<ReturnType<typeof loadSdk>> | undefined;
let app: FirebaseApp | undefined;
let analytics: Analytics | undefined;
let collecting = false;
/** Um `enable` que termina depois de um `disable` não liga nada. */
let generation = 0;

/** Trava do próprio gtag: vale na hora, sem esperar o SDK. */
function setGaDisabled(measurementId: string, disabled: boolean) {
  (window as unknown as Record<string, boolean>)[`ga-disable-${measurementId}`] = disabled;
}

/** Endereço sem query string, exceto os `utm_*` que dizem de onde veio a visita. */
function clean(address: string) {
  if (!address) return "";
  const url = new URL(address);
  const utm = [...url.searchParams].filter(([key]) => key.startsWith("utm_"));
  const query = utm.length ? `?${new URLSearchParams(utm)}` : "";
  return `${url.origin}${url.pathname}${query}`;
}

const currentPage = () => ({
  page_location: clean(window.location.href),
  page_referrer: clean(document.referrer),
});

/** Vale para todo evento, também os que o gtag envia sozinho. Chame a cada mudança de página. */
export function setPage() {
  const page = currentPage();
  if (collecting) sdk?.setDefaultEventParameters(page);
  return page.page_location;
}

/** Só os cookies deste host: os do app web, no domínio dele, ficam. */
function clearGaCookies() {
  for (const item of document.cookie.split("; ")) {
    const name = item.split("=")[0];
    if (name !== "_ga" && !name.startsWith("_ga_")) continue;
    document.cookie = `${name}=; Path=/; Max-Age=0`;
    document.cookie = `${name}=; Path=/; Max-Age=0; Domain=.${location.hostname}`;
  }
}

export async function enable(): Promise<boolean> {
  const config = analyticsConfig();
  if (!config) return false;
  const mine = ++generation;
  try {
    const loaded = await loadSdk();
    if (!(await loaded.isSupported()) || mine !== generation) return false;
    sdk = loaded;
    setGaDisabled(config.measurementId, false);
    app ??= loaded.getApps()[0] ?? loaded.initializeApp(config);
    // Antes de iniciar: o primeiro evento já sai com o endereço filtrado.
    loaded.setDefaultEventParameters(currentPage());
    analytics ??= loaded.initializeAnalytics(app, {
      config: {
        send_page_view: false,
        cookie_domain: "none",
        cookie_expires: CONSENT_MAX_AGE,
        allow_google_signals: false,
        allow_ad_personalization_signals: false,
      },
    });
    loaded.setAnalyticsCollectionEnabled(analytics, true);
    collecting = true;
    return true;
  } catch {
    return false;
  }
}

export function disable() {
  generation += 1;
  collecting = false;
  const config = analyticsConfig();
  if (sdk && app && analytics && config) {
    setGaDisabled(config.measurementId, true);
    sdk.setAnalyticsCollectionEnabled(analytics, false);
    // Apaga o identificador que o Firebase guardou no navegador.
    sdk.deleteInstallations(sdk.getInstallations(app)).catch(() => {});
  }
  clearGaCookies();
}

export function log({ name, params }: AnalyticsEvent) {
  if (!collecting || !sdk || !analytics) return;
  sdk.logEvent(analytics, name as string, params);
}

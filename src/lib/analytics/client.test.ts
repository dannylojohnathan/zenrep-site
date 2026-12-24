import { IDBFactory } from "fake-indexeddb";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const sdk = vi.hoisted(() => ({
  loaded: vi.fn(),
  isSupported: vi.fn(),
  initializeAnalytics: vi.fn(() => ({ kind: "analytics" })),
  setAnalyticsCollectionEnabled: vi.fn(),
  logEvent: vi.fn(),
  setDefaultEventParameters: vi.fn(),
  setUserId: vi.fn(),
  getApps: vi.fn(() => []),
  initializeApp: vi.fn(() => ({ kind: "app" })),
  getInstallations: vi.fn(() => ({ kind: "installations" })),
  getToken: vi.fn(() => Promise.resolve("token")),
  deleteInstallations: vi.fn(() => Promise.resolve()),
}));

vi.mock("firebase/app", () => {
  sdk.loaded();
  return { getApps: sdk.getApps, initializeApp: sdk.initializeApp };
});
vi.mock("firebase/analytics", () => ({
  isSupported: sdk.isSupported,
  initializeAnalytics: sdk.initializeAnalytics,
  setAnalyticsCollectionEnabled: sdk.setAnalyticsCollectionEnabled,
  logEvent: sdk.logEvent,
  setDefaultEventParameters: sdk.setDefaultEventParameters,
  setUserId: sdk.setUserId,
}));
vi.mock("firebase/installations", () => ({
  getInstallations: sdk.getInstallations,
  getToken: sdk.getToken,
  deleteInstallations: sdk.deleteInstallations,
}));

const VARS = ["API_KEY", "PROJECT_ID", "APP_ID", "MEASUREMENT_ID"].map((name) => `NEXT_PUBLIC_FIREBASE_${name}`);
const pageView = { name: "page_view", params: { page_location: "http://localhost/", page_title: "Início" } } as const;
let client: typeof import("./client");

beforeEach(async () => {
  vi.resetModules();
  vi.clearAllMocks();
  sdk.isSupported.mockResolvedValue(true);
  VARS.forEach((name) => vi.stubEnv(name, "G-TEST"));
  client = await import("./client");
});

const DB = "firebase-installations-database";
const STORE = "firebase-installations-store";

beforeEach(() => vi.stubGlobal("indexedDB", new IDBFactory()));

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

const done = <T,>(request: IDBRequest<T>) =>
  new Promise<T>((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });

/** O banco como o Firebase o deixa, com a conexão aberta, como numa aba que segue carregada. */
async function installationInOtherTab() {
  const request = indexedDB.open(DB, 1);
  request.onupgradeneeded = () => request.result.createObjectStore(STORE);
  const db = await done(request);
  await done(db.transaction(STORE, "readwrite").objectStore(STORE).put({ fid: "abc" }, "app"));
  return db;
}

const records = (db: IDBDatabase) => done(db.transaction(STORE).objectStore(STORE).count());

describe("analytics client", () => {
  it("não baixa o SDK ao importar, desligar ou registrar sem aceite", () => {
    client.disable();
    client.log(pageView);
    expect(sdk.loaded).not.toHaveBeenCalled();
    expect(sdk.logEvent).not.toHaveBeenCalled();
  });

  it("liga sem page_view automático, sem sinais de anúncio, com cookie só no host", async () => {
    await expect(client.enable()).resolves.toBe(true);
    expect(sdk.initializeAnalytics).toHaveBeenCalledWith(
      { kind: "app" },
      {
        config: {
          send_page_view: false,
          cookie_domain: "none",
          cookie_expires: 31536000,
          allow_google_signals: false,
          allow_ad_personalization_signals: false,
        },
      },
    );
    expect(sdk.setAnalyticsCollectionEnabled).toHaveBeenLastCalledWith({ kind: "analytics" }, true);
    client.log(pageView);
    expect(sdk.logEvent).toHaveBeenCalledWith({ kind: "analytics" }, "page_view", pageView.params);
    expect(sdk.setUserId).not.toHaveBeenCalled();
  });

  it("filtra o endereço de todos os eventos antes de iniciar e a cada página", async () => {
    window.history.replaceState(null, "", "/?email=a%40b.com&utm_source=insta&gclid=1#faq");
    vi.spyOn(document, "referrer", "get").mockReturnValue("https://ex.com/p?token=segredo&utm_medium=cpc");
    await client.enable();

    expect(sdk.setDefaultEventParameters).toHaveBeenLastCalledWith({
      page_location: `${location.origin}/?utm_source=insta`,
      page_referrer: "https://ex.com/p?utm_medium=cpc",
    });
    expect(sdk.setDefaultEventParameters.mock.invocationCallOrder[0]).toBeLessThan(
      sdk.initializeAnalytics.mock.invocationCallOrder[0],
    );

    window.history.replaceState(null, "", "/termos-de-uso?x=1");
    expect(client.setPage()).toBe(`${location.origin}/termos-de-uso`);
    expect(sdk.setDefaultEventParameters).toHaveBeenLastCalledWith(
      expect.objectContaining({ page_location: `${location.origin}/termos-de-uso` }),
    );
  });

  it("ao desligar para a coleta, apaga os cookies _ga* e a instalação", async () => {
    await client.enable();
    document.cookie = "_ga=1; Path=/";
    document.cookie = "_ga_TEST=2; Path=/";
    document.cookie = "outro=3; Path=/";

    client.disable();
    client.log(pageView);

    expect(document.cookie).toBe("outro=3");
    expect(sdk.setAnalyticsCollectionEnabled).toHaveBeenLastCalledWith({ kind: "analytics" }, false);
    expect((window as unknown as Record<string, boolean>)["ga-disable-G-TEST"]).toBe(true);
    await vi.waitFor(() => expect(sdk.deleteInstallations).toHaveBeenCalledOnce());
    expect(sdk.logEvent).not.toHaveBeenCalled();
  });

  it("espera o registro pendente antes de apagar a instalação", async () => {
    let register: (token: string) => void = () => {};
    sdk.getToken.mockReturnValueOnce(new Promise<string>((resolve) => (register = resolve)));
    await client.enable();

    client.disable();
    expect(sdk.deleteInstallations).not.toHaveBeenCalled();
    register("token");
    await vi.waitFor(() => expect(sdk.deleteInstallations).toHaveBeenCalledOnce());
  });

  it("revogar não pede token novo, para não registrar de novo o que outra aba apagou", async () => {
    await client.enable();
    sdk.getToken.mockClear();
    client.disable();
    await vi.waitFor(() => expect(sdk.deleteInstallations).toHaveBeenCalledOnce());
    expect(sdk.getToken).not.toHaveBeenCalled();
  });

  it("aceitar de novo com a exclusão ainda esperando o registro não apaga a instalação", async () => {
    let register: (token: string) => void = () => {};
    sdk.getToken.mockReturnValueOnce(new Promise<string>((resolve) => (register = resolve)));
    await client.enable();
    client.disable();
    await client.enable();
    register("token");
    await new Promise((resolve) => setTimeout(resolve));
    expect(sdk.deleteInstallations).not.toHaveBeenCalled();
  });

  it("mantém a origem de um app Android", async () => {
    vi.spyOn(document, "referrer", "get").mockReturnValue("android-app://com.exemplo.app/?x=1");
    await client.enable();
    expect(sdk.setDefaultEventParameters).toHaveBeenLastCalledWith(
      expect.objectContaining({ page_referrer: "android-app://com.exemplo.app/" }),
    );
  });

  it("sem conexão, apaga o identificador na hora, com o banco ainda aberto", async () => {
    const db = await installationInOtherTab();
    sdk.deleteInstallations.mockRejectedValueOnce(new Error("offline"));
    await client.enable();
    client.disable();
    await vi.waitFor(async () => expect(await records(db)).toBe(0));
  });

  it("numa carga sem escolha válida, apaga o identificador sem baixar o SDK nem travar a outra aba", async () => {
    const db = await installationInOtherTab();
    client.disable();
    await vi.waitFor(async () => expect(await records(db)).toBe(0));
    // Excluir o banco deixaria esta abertura presa atrás da conexão da outra aba.
    await expect(done(indexedDB.open(DB))).resolves.toBeTruthy();
    expect(sdk.loaded).not.toHaveBeenCalled();
  });

  it("não cria o banco de quem nunca teve identificador", async () => {
    client.disable();
    await new Promise((resolve) => setTimeout(resolve, 20));
    expect(await indexedDB.databases()).toEqual([]);
  });

  it("religa sem iniciar o Analytics de novo", async () => {
    await client.enable();
    client.disable();
    await client.enable();
    expect(sdk.initializeAnalytics).toHaveBeenCalledOnce();
    expect((window as unknown as Record<string, boolean>)["ga-disable-G-TEST"]).toBe(false);
  });

  it("não liga se a pessoa revogar enquanto o SDK carrega", async () => {
    const pending = client.enable();
    client.disable();
    await expect(pending).resolves.toBe(false);
    expect(sdk.initializeAnalytics).not.toHaveBeenCalled();
  });

  it("devolve false sem erro quando o navegador não é suportado ou o SDK falha", async () => {
    sdk.isSupported.mockResolvedValueOnce(false);
    await expect(client.enable()).resolves.toBe(false);
    sdk.isSupported.mockRejectedValueOnce(new Error("falhou"));
    await expect(client.enable()).resolves.toBe(false);
    expect(sdk.initializeAnalytics).not.toHaveBeenCalled();
  });

  it.each(VARS)("não coleta sem %s", async (name) => {
    vi.stubEnv(name, "  ");
    await expect(client.enable()).resolves.toBe(false);
    expect(sdk.loaded).not.toHaveBeenCalled();
  });
});

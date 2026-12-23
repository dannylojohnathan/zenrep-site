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

afterEach(() => vi.unstubAllEnvs());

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
    expect(sdk.deleteInstallations).toHaveBeenCalledOnce();
    expect(sdk.logEvent).not.toHaveBeenCalled();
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

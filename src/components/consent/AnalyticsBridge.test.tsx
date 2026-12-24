import { act, cleanup, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { StoreButtons } from "@/components/ui/StoreButtons";

const client = vi.hoisted(() => ({
  // O filtro do endereço é testado em client.test.ts.
  setPage: vi.fn(() => `${window.location.origin}${window.location.pathname}`),
  enable: vi.fn(() => Promise.resolve(true)),
  disable: vi.fn(),
  log: vi.fn(),
}));
const route = vi.hoisted(() => ({ pathname: "/" }));

vi.mock("@/lib/analytics/client", () => client);
vi.mock("next/navigation", () => ({ usePathname: () => route.pathname }));
// Os links das lojas ainda estão vazios: o teste usa endereços de mentira.
vi.mock("@/content/site", () => ({
  siteConfig: {
    webAppUrl: "#web",
    stores: { appStore: "#apple", googlePlay: "#google" },
  },
}));

let store: typeof import("@/lib/consent/consentStore");
let Bridge: typeof import("./AnalyticsBridge").AnalyticsBridge;

beforeEach(async () => {
  vi.resetModules();
  vi.clearAllMocks();
  route.pathname = "/";
  document.title = "Início";
  window.history.replaceState(null, "", "/?email=a%40b.com&utm_source=insta&gclid=1&utm_campaign=x");
  document.cookie = "zenrep_consent=; Path=/; Max-Age=0";
  store = await import("@/lib/consent/consentStore");
  Bridge = (await import("./AnalyticsBridge")).AnalyticsBridge;
});

afterEach(cleanup);

const settle = () => act(async () => {});
const events = () => client.log.mock.calls.map(([event]) => event);

describe("AnalyticsBridge", () => {
  it("sem aceite de análise não liga nem registra página", async () => {
    store.save(["MARKETING"]);
    render(<Bridge />);
    await settle();
    expect(client.enable).not.toHaveBeenCalled();
    expect(client.log).not.toHaveBeenCalled();
  });

  it("ao aceitar, liga e envia um page_view só com os utm_*", async () => {
    render(<Bridge />);
    await act(async () => store.save(["ANALYTICS"]));
    expect(client.enable).toHaveBeenCalledOnce();
    expect(events()).toEqual([
      {
        name: "page_view",
        params: {
          page_location: `${location.origin}/`,
          page_title: "Início",
        },
      },
    ]);
  });

  it("envia um único page_view por mudança de caminho", async () => {
    store.save(["ANALYTICS"]);
    const view = render(<Bridge />);
    await settle();
    window.history.replaceState(null, "", "/termos-de-uso?x=1");
    route.pathname = "/termos-de-uso";
    view.rerender(<Bridge />);
    view.rerender(<Bridge />);
    expect(events()).toHaveLength(2);
    expect(events()[1].params.page_location).toBe(`${location.origin}/termos-de-uso`);
  });

  it("ao retirar a análise, desliga sem recarregar", async () => {
    store.save(["ANALYTICS"]);
    render(<Bridge />);
    await settle();
    await act(async () => store.save([]));
    expect(client.disable).toHaveBeenCalled();
  });

  it("ao aceitar de novo, envia outro page_view da página atual", async () => {
    store.save(["ANALYTICS"]);
    render(<Bridge />);
    await settle();
    await act(async () => store.save([]));
    await act(async () => store.save(["ANALYTICS"]));
    expect(events()).toHaveLength(2);
  });

  it("não registra página quando o SDK não liga", async () => {
    client.enable.mockResolvedValueOnce(false);
    store.save(["ANALYTICS"]);
    render(<Bridge />);
    await settle();
    expect(client.log).not.toHaveBeenCalled();
  });

  it.each([
    ["App Store", { name: "store_click", params: { store: "app_store" } }],
    ["Google Play", { name: "store_click", params: { store: "google_play" } }],
    ["Experimente na Web", { name: "web_app_click", params: {} }],
  ])("registra o clique em %s", (label, expected) => {
    const view = render(
      <>
        <Bridge />
        <StoreButtons webApp />
      </>,
    );
    view.getByText(label).click();
    expect(events()).toEqual([expected]);
  });
});

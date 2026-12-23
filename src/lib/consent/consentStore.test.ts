import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

type Store = typeof import("./consentStore");
let store: Store;

const clearCookie = () => {
  document.cookie = "zenrep_consent=; Path=/; Max-Age=0";
};

beforeEach(async () => {
  vi.resetModules();
  clearCookie();
  store = await import("./consentStore");
});

afterEach(() => vi.restoreAllMocks());

describe("consentStore", () => {
  it("começa sem escolha e com o painel fechado", () => {
    expect(store.getSnapshot()).toEqual({ choice: null, panelOpen: false });
  });

  it("grava categorias, versão e data em cookie de 12 meses, sem Domain", async () => {
    const write = vi.spyOn(document, "cookie", "set");
    store.save(["ANALYTICS"]);

    const written = write.mock.calls[0][0];
    expect(written).toContain("Max-Age=31536000");
    expect(written).toContain("Path=/");
    expect(written).toContain("SameSite=Lax");
    expect(written).not.toContain("Domain");

    vi.resetModules();
    const reloaded: Store = await import("./consentStore");
    const { choice } = reloaded.getSnapshot();
    expect(choice?.categories).toEqual(["ANALYTICS"]);
    expect(choice?.version).toBe("2026-12-23");
    expect(Date.parse(choice!.decidedAt)).not.toBeNaN();
  });

  it("fecha o painel ao gravar e grava a recusa sem categorias", () => {
    store.openPanel();
    expect(store.getSnapshot().panelOpen).toBe(true);
    store.save([]);
    expect(store.getSnapshot().panelOpen).toBe(false);
    expect(store.getSnapshot().choice?.categories).toEqual([]);
  });

  it("aplica a escolha mudada em outra aba quando esta volta ao foco", () => {
    const listener = vi.fn();
    const unsubscribe = store.subscribe(listener);
    store.save(["ANALYTICS"]);
    clearCookie();

    window.dispatchEvent(new Event("focus"));

    expect(store.getSnapshot().choice).toBeNull();
    expect(listener).toHaveBeenCalledTimes(2);
    unsubscribe();
  });

  it("relê a escolha quando a aba volta a ficar visível", () => {
    const unsubscribe = store.subscribe(() => {});
    store.save(["ANALYTICS"]);
    clearCookie();
    document.dispatchEvent(new Event("visibilitychange"));
    expect(store.getSnapshot().choice).toBeNull();
    unsubscribe();
  });

  it("mantém a escolha em memória quando o navegador bloqueia cookies", () => {
    vi.spyOn(document, "cookie", "set").mockImplementation(() => {});
    store.save(["ANALYTICS"]);
    store.sync();
    expect(store.getSnapshot().choice?.categories).toEqual(["ANALYTICS"]);
  });
});

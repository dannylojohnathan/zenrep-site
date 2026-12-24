import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

// O jsdom não implementa o <dialog> modal.
HTMLDialogElement.prototype.showModal = function () {
  this.setAttribute("open", "");
};

const VARS = ["API_KEY", "PROJECT_ID", "APP_ID", "MEASUREMENT_ID"].map((name) => `NEXT_PUBLIC_FIREBASE_${name}`);
let store: typeof import("@/lib/consent/consentStore");
let ui: React.ReactElement;

beforeEach(async () => {
  vi.resetModules();
  document.cookie = "zenrep_consent=; Path=/; Max-Age=0";
  VARS.forEach((name) => vi.stubEnv(name, "x"));
  store = await import("@/lib/consent/consentStore");
  const { ConsentBanner } = await import("./ConsentBanner");
  const { PreferencesButton } = await import("./PreferencesButton");
  ui = (
    <>
      <ConsentBanner />
      <PreferencesButton />
    </>
  );
});

afterEach(() => {
  cleanup();
  vi.unstubAllEnvs();
});

const banner = () => screen.queryByRole("region", { name: "Aviso de cookies" });
const button = (name: string) => screen.getByRole("button", { name });
const box = (name: RegExp) => screen.getByRole<HTMLInputElement>("checkbox", { name });
const choice = () => store.getSnapshot().choice?.categories;

describe("aviso de cookies", () => {
  it("oferece aceitar, recusar e personalizar, com aceitar e recusar no mesmo destaque", () => {
    render(ui);
    const actions = within(banner()!).getAllByRole("button").map((item) => item.textContent);
    expect(actions).toEqual(["Aceitar todos", "Recusar", "Personalizar"]);
    expect(button("Recusar").className).toBe(button("Aceitar todos").className);
    expect(screen.getByRole("link", { name: "Política de Privacidade" }).getAttribute("href")).toBe(
      "/politica-de-privacidade",
    );
  });

  it.each([
    ["Aceitar todos", ["ANALYTICS", "FUNCTIONAL", "MARKETING"]],
    ["Recusar", []],
  ])("%s grava a escolha e fecha o aviso", async (name, expected) => {
    render(ui);
    await userEvent.click(button(name));
    expect(choice()).toEqual(expected);
    expect(banner()).toBeNull();
  });

  it("não volta para quem já escolheu", () => {
    store.save([]);
    render(ui);
    expect(banner()).toBeNull();
  });

  it("no painel, só os necessários vêm ligados e travados", async () => {
    render(ui);
    await userEvent.click(button("Personalizar"));
    expect(box(/Necessários/).checked && box(/Necessários/).disabled).toBe(true);
    for (const name of [/Análise/, /Funcionais/, /Marketing/]) expect(box(name).checked).toBe(false);
  });

  it("salva só o que foi marcado e reabre pelo rodapé com a escolha atual", async () => {
    render(ui);
    await userEvent.click(button("Personalizar"));
    await userEvent.click(box(/Análise/));
    await userEvent.click(button("Salvar escolha"));
    expect(choice()).toEqual(["ANALYTICS"]);

    await userEvent.click(button("Preferências de cookies"));
    expect(box(/Análise/).checked).toBe(true);
    expect(box(/Marketing/).checked).toBe(false);
  });

  it("Recusar todos grava sem categoria opcional e fecha o painel", async () => {
    store.save(["ANALYTICS"]);
    render(ui);
    await userEvent.click(button("Preferências de cookies"));
    await userEvent.click(button("Recusar todos"));
    expect(choice()).toEqual([]);
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("fechar o painel sem salvar devolve o aviso", async () => {
    render(ui);
    await userEvent.click(button("Personalizar"));
    await userEvent.click(button("Fechar"));
    expect(banner()).not.toBeNull();
    expect(choice()).toBeUndefined();
  });

  it("é operável pelo teclado", async () => {
    render(ui);
    await userEvent.tab();
    await userEvent.tab();
    expect(document.activeElement).toBe(button("Aceitar todos"));
    await userEvent.keyboard("{Enter}");
    expect(banner()).toBeNull();
  });

  it("o painel é operável pelo teclado", async () => {
    render(ui);
    await userEvent.click(button("Personalizar"));
    box(/Análise/).focus();
    await userEvent.keyboard(" ");
    button("Salvar escolha").focus();
    await userEvent.keyboard("{Enter}");
    expect(choice()).toEqual(["ANALYTICS"]);
  });

  it("sem Firebase configurado não mostra aviso nem link no rodapé", () => {
    vi.stubEnv(VARS[3], "");
    const { container } = render(ui);
    expect(container.innerHTML).toBe("");
  });
});

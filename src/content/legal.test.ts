import { describe, expect, it } from "vitest";
import { privacyPolicyContent } from "./legal";

const cookies = JSON.stringify(
  privacyPolicyContent.sections.flatMap((section) => section.subsections).find((item) => item.id === "2-8"),
);

describe("Política de Privacidade: visitante do site", () => {
  it.each([
    ["finalidade", "entender como o site é usado"],
    ["dados coletados", "páginas visitadas"],
    ["operador", "Google"],
    ["transferência internacional", "fora do Brasil"],
    ["identificador do Firebase", "identificador de instalação do Firebase"],
    ["validade da escolha", "12 meses"],
    ["como revogar", "Preferências de cookies"],
    ["revogação não apaga o enviado", "não apaga o que já foi enviado"],
    ["retenção", "14 meses"],
    ["canal de exclusão", "privacidade@zenrep.com.br"],
    ["limite de localização", "pode não ser possível localizar"],
  ])("informa %s", (_, text) => {
    expect(cookies).toContain(text);
  });

  it("sai como versão nova", () => {
    expect(privacyPolicyContent.version).toBe("Versão 1.4 · Dezembro 2026");
  });
});

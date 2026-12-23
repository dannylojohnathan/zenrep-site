import { describe, expect, it } from "vitest";
import { CONSENT_VERSION, parse, serialize, type Choice } from "./consent";

const now = Date.parse("2026-12-23T12:00:00Z");
const day = 24 * 60 * 60 * 1000;
const choice: Choice = {
  version: CONSENT_VERSION,
  categories: ["ANALYTICS"],
  decidedAt: new Date(now).toISOString(),
};

describe("consent", () => {
  it("devolve a escolha gravada", () => {
    expect(parse(serialize(choice), now)).toEqual(choice);
  });

  it("vale por 12 meses", () => {
    expect(parse(serialize(choice), now + 364 * day)).toEqual(choice);
    expect(parse(serialize(choice), now + 365 * day)).toBeNull();
  });

  it("ignora escolha de outra versão", () => {
    expect(parse(serialize({ ...choice, version: "2020-01-01" }), now)).toBeNull();
  });

  it.each([
    "",
    "%",
    "não é json",
    "null",
    encodeURIComponent(JSON.stringify({ version: CONSENT_VERSION })),
    encodeURIComponent(JSON.stringify({ ...choice, categories: ["OUTRA"] })),
    encodeURIComponent(JSON.stringify({ ...choice, decidedAt: "ontem" })),
  ])("ignora cookie fora do formato: %s", (raw) => {
    expect(parse(raw, now)).toBeNull();
  });
});

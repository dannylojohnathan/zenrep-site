import { cleanup, render, screen } from "@testing-library/react";
import { isValidElement, type ReactNode } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { AnalyticsBridge } from "@/components/consent/AnalyticsBridge";
import { ConsentBanner } from "@/components/consent/ConsentBanner";
import { SiteFooter } from "@/components/layout/SiteFooter";
import RootLayout from "./layout";

vi.mock("next/font/google", () => ({ Sora: () => ({ variable: "" }) }));

/** Todos os componentes da árvore que o layout devolve, sem renderizá-los. */
function types(node: ReactNode): unknown[] {
  if (Array.isArray(node)) return node.flatMap(types);
  if (!isValidElement<{ children?: ReactNode }>(node)) return [];
  return [node.type, ...types(node.props.children)];
}

afterEach(() => {
  cleanup();
  vi.unstubAllEnvs();
});

describe("montagem do consentimento", () => {
  it("o layout de todas as páginas tem o aviso, a ponte e o rodapé", () => {
    const tree = types(RootLayout({ children: null, params: Promise.resolve({}) }));
    expect(tree).toEqual(expect.arrayContaining([ConsentBanner, AnalyticsBridge, SiteFooter]));
  });

  it("o rodapé oferece Preferências de cookies", () => {
    for (const name of ["API_KEY", "PROJECT_ID", "APP_ID", "MEASUREMENT_ID"]) {
      vi.stubEnv(`NEXT_PUBLIC_FIREBASE_${name}`, "x");
    }
    render(<SiteFooter />);
    expect(screen.getByRole("button", { name: "Preferências de cookies" })).toBeTruthy();
  });
});

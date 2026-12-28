import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import sitemap from "@/app/sitemap";
import { SiteFooter } from "@/components/layout/SiteFooter";
import SupportPage from "./page";

afterEach(cleanup);

// A URL e o e-mail são informados na App Store e no Google Play.
describe("suporte", () => {
  it("mostra o e-mail de suporte como link", () => {
    render(<SupportPage />);
    const link = screen.getByRole("link", { name: "suporte@zenrep.com.br" });
    expect(link.getAttribute("href")).toBe("mailto:suporte@zenrep.com.br");
  });

  it("está no rodapé e no sitemap", () => {
    render(<SiteFooter />);
    expect(screen.getByRole("link", { name: "Suporte" }).getAttribute("href")).toBe("/suporte");
    expect(sitemap().map(({ url }) => url)).toContain("https://www.zenrep.com.br/suporte");
  });
});

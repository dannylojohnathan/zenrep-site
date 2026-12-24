import type { Metadata, Viewport } from "next";
import { Sora } from "next/font/google";
import { AnalyticsBridge } from "@/components/consent/AnalyticsBridge";
import { ConsentBanner } from "@/components/consent/ConsentBanner";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { IconSprite } from "@/components/ui/Icons";
import { siteConfig } from "@/content/site";
import { JsonLd } from "@/lib/seo/JsonLd";
import "./globals.css";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name}: ${siteConfig.headline.toLowerCase()}`,
    template: `%s · ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "app de treino",
    "check-in academia",
    "ranking fitness",
    "comunidade fitness",
    "treino guiado",
    "treino grátis",
    "conquistas",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: `${siteConfig.name}: ${siteConfig.headline.toLowerCase()}`,
    description: siteConfig.description,
    url: "/",
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name}: ${siteConfig.headline.toLowerCase()}`,
    description: siteConfig.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0f6e56",
  colorScheme: "dark",
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.name,
  url: siteConfig.url,
  logo: `${siteConfig.url}/icon.svg`,
  slogan: siteConfig.tagline,
};

const applicationJsonLd = {
  "@context": "https://schema.org",
  "@type": "MobileApplication",
  name: siteConfig.name,
  description: siteConfig.description,
  operatingSystem: "Android, iOS",
  applicationCategory: "HealthApplication",
  inLanguage: "pt-BR",
  offers: { "@type": "Offer", price: "0", priceCurrency: "BRL" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={sora.variable} data-scroll-behavior="smooth">
      <body className="min-h-screen">
        <IconSprite />
        <JsonLd data={organizationJsonLd} />
        <JsonLd data={applicationJsonLd} />
        <SiteHeader />
        <main id="conteudo">{children}</main>
        <SiteFooter />
        <ConsentBanner />
        <AnalyticsBridge />
      </body>
    </html>
  );
}

import Link from "next/link";
import { PreferencesButton } from "@/components/consent/PreferencesButton";
import { siteConfig } from "@/content/site";
import { Icon } from "@/components/ui/Icons";

export function SiteFooter() {
  return (
    <footer>
      <div className="w">
        <Link className="logo" href="/#inicio">
          <Icon name="z" className="" />
          {siteConfig.name}
        </Link>
        <nav aria-label="Rodapé">
          {siteConfig.navigation.map(({ label, href }) =>
            href ? (
              <Link key={label} href={href}>
                {label}
              </Link>
            ) : (
              <span key={label} className="off">
                {label}
                <span className="soon">Em breve</span>
              </span>
            ),
          )}
          <Link href={siteConfig.support.href}>{siteConfig.support.label}</Link>
          {siteConfig.legalLinks.map(({ label, href }) => (
            <Link key={label} href={href} target="_blank">
              {label}
            </Link>
          ))}
          <PreferencesButton />
        </nav>
        <p className="fine">zenrep.com.br · As telas mostram dados de demonstração.</p>
      </div>
    </footer>
  );
}

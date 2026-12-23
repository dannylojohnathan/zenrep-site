import { siteConfig } from "@/content/site";
import { Icon } from "./Icons";

const stores = [
  { name: "App Store", icon: "apple", href: siteConfig.stores.appStore, article: "na" },
  { name: "Google Play", icon: "gplay", href: siteConfig.stores.googlePlay, article: "no" },
];

export function StoreButtons({ webApp = false }: { webApp?: boolean }) {
  return (
    <div className="st">
      {stores.map(({ name, icon, href, article }) => {
        const content = (
          <>
            <Icon name={icon} className="" />
            <b>
              <small>{`${href ? "Baixar" : "Em breve"} ${article}`}</small>
              {name}
            </b>
          </>
        );
        return href ? (
          <a key={name} href={href}>
            {content}
          </a>
        ) : (
          <span key={name}>{content}</span>
        );
      })}
      {webApp && (
        <a className="web" href={siteConfig.webAppUrl} target="_blank" rel="noopener">
          <Icon name="z" className="" />
          Experimente na Web
        </a>
      )}
    </div>
  );
}

import { siteConfig } from "@/content/site";
import { Icon } from "./Icons";

const stores = [
  { name: "App Store", id: "app_store", icon: "apple", href: siteConfig.stores.appStore, article: "na" },
  { name: "Google Play", id: "google_play", icon: "gplay", href: siteConfig.stores.googlePlay, article: "no" },
];

export function StoreButtons({ webApp = false }: { webApp?: boolean }) {
  return (
    <div className="st">
      {stores.map(({ name, id, icon, href, article }) => {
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
          <a key={name} href={href} data-track="store_click" data-store={id}>
            {content}
          </a>
        ) : (
          <span key={name}>{content}</span>
        );
      })}
      {webApp && (
        <a
          className="web"
          href={siteConfig.webAppUrl}
          target="_blank"
          rel="noopener"
          data-track="web_app_click"
        >
          <Icon name="z" className="" />
          Experimente na Web
        </a>
      )}
    </div>
  );
}

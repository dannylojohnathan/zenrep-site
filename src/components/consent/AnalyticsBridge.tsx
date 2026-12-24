"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { disable, enable, log, setPage } from "@/lib/analytics/client";
import { useConsent } from "./useConsent";

function trackClick(event: MouseEvent) {
  const target = (event.target as Element).closest<HTMLElement>("[data-track]");
  const { track, store } = target?.dataset ?? {};
  if (track === "web_app_click") log({ name: track, params: {} });
  if (track === "store_click" && (store === "app_store" || store === "google_play")) {
    log({ name: track, params: { store } });
  }
}

/** Liga o consentimento ao Analytics. Não desenha nada. */
export function AnalyticsBridge() {
  const consent = useConsent();
  const pathname = usePathname();
  const [ready, setReady] = useState(false);
  const sent = useRef<string | null>(null);
  const allowed = consent ? (consent.choice?.categories.includes("ANALYTICS") ?? false) : null;

  useEffect(() => {
    if (allowed === null) return;
    if (!allowed) {
      disable();
      return;
    }
    let current = true;
    enable().then((ok) => {
      if (current) setReady(ok);
    });
    return () => {
      current = false;
      sent.current = null;
      setReady(false);
    };
  }, [allowed]);

  useEffect(() => {
    if (!ready || sent.current === pathname) return;
    sent.current = pathname;
    log({ name: "page_view", params: { page_location: setPage(), page_title: document.title } });
  }, [ready, pathname]);

  useEffect(() => {
    document.addEventListener("click", trackClick);
    return () => document.removeEventListener("click", trackClick);
  }, []);

  return null;
}

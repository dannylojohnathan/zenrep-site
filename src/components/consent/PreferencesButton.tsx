"use client";

import { analyticsConfig } from "@/lib/analytics/config";
import { openPanel } from "@/lib/consent/consentStore";
import { useConsent } from "./useConsent";

export function PreferencesButton() {
  const consent = useConsent();
  if (!consent || !analyticsConfig()) return null;

  return (
    <button type="button" className="ckl" onClick={openPanel}>
      Preferências de cookies
    </button>
  );
}

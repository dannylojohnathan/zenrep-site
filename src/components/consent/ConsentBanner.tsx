"use client";

import Link from "next/link";
import { useState } from "react";
import { analyticsConfig } from "@/lib/analytics/config";
import { CATEGORIES, type Category } from "@/lib/consent/consent";
import { closePanel, openPanel, save } from "@/lib/consent/consentStore";
import { useConsent } from "./useConsent";

const OPTIONS: Record<Category, { label: string; text: string }> = {
  ANALYTICS: { label: "Análise", text: "Google Analytics: páginas visitadas e cliques que levam ao app." },
  FUNCTIONAL: { label: "Funcionais", text: "Nenhuma ferramenta ativa hoje." },
  MARKETING: { label: "Marketing", text: "Nenhuma ferramenta ativa hoje." },
};

const openModal = (dialog: HTMLDialogElement | null) => {
  if (dialog && !dialog.open) dialog.showModal();
};

function Panel({ initial }: { initial: Category[] }) {
  const [selected, setSelected] = useState(initial);

  const toggle = (category: Category, on: boolean) =>
    setSelected(CATEGORIES.filter((item) => (item === category ? on : selected.includes(item))));

  return (
    <dialog ref={openModal} className="cks" aria-labelledby="cks-titulo" onClose={closePanel}>
      <h2 id="cks-titulo">Preferências de cookies</h2>
      <label>
        <input type="checkbox" checked disabled readOnly />
        <span>
          <b>Necessários</b>
          Guardam a sua escolha sobre cookies.
        </span>
      </label>
      {CATEGORIES.map((category) => (
        <label key={category}>
          <input
            type="checkbox"
            checked={selected.includes(category)}
            onChange={(event) => toggle(category, event.target.checked)}
          />
          <span>
            <b>{OPTIONS[category].label}</b>
            {OPTIONS[category].text}
          </span>
        </label>
      ))}
      <div className="acts">
        <button type="button" className="btn pri" onClick={() => save(selected)}>
          Salvar escolha
        </button>
        <button type="button" className="btn pri" onClick={() => save([])}>
          Recusar todos
        </button>
        <button type="button" className="btn sec-b" onClick={closePanel}>
          Fechar
        </button>
      </div>
    </dialog>
  );
}

export function ConsentBanner() {
  const consent = useConsent();
  if (!consent || !analyticsConfig()) return null;
  if (consent.panelOpen) return <Panel initial={consent.choice?.categories ?? []} />;
  if (consent.choice) return null;

  return (
    <section className="ck" aria-label="Aviso de cookies">
      <div className="w">
        <p>
          Usamos cookies de análise para entender como o site é usado, somente se você aceitar.{" "}
          <Link href="/politica-de-privacidade">Política de Privacidade</Link>
        </p>
        <div className="acts">
          <button type="button" className="btn pri" onClick={() => save([...CATEGORIES])}>
            Aceitar todos
          </button>
          <button type="button" className="btn pri" onClick={() => save([])}>
            Recusar
          </button>
          <button type="button" className="btn sec-b" onClick={openPanel}>
            Personalizar
          </button>
        </div>
      </div>
    </section>
  );
}

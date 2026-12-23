"use client";

import Link from "next/link";
import { useState } from "react";
import { siteConfig } from "@/content/site";
import { Icon } from "@/components/ui/Icons";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="top">
      <div className="w">
        <Link className="logo" href="/#inicio" onClick={() => setOpen(false)}>
          <Icon name="z" className="" />
          {siteConfig.name}
        </Link>
        <nav className={open ? "nav on" : "nav"} id="nav" aria-label="Principal">
          {siteConfig.navigation.map(({ label, href }) =>
            href ? (
              <Link key={label} href={href} onClick={() => setOpen(false)}>
                {label}
              </Link>
            ) : (
              <span key={label} className="off">
                {label}
                <span className="soon">Em breve</span>
              </span>
            ),
          )}
        </nav>
        <button
          type="button"
          className="mb"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          aria-controls="nav"
          onClick={() => setOpen(!open)}
        >
          <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
      </div>
    </header>
  );
}

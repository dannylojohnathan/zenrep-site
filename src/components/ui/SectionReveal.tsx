"use client";

import { useEffect } from "react";

// Faz o conteúdo de cada seção subir devagar sempre que ela volta à tela, descendo ou subindo a página.
// Só esconde o que está fora da tela: sem JavaScript, tudo continua visível.
export function SectionReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Observa a seção, que não se move, e anima o conteúdo dela.
    const sections = [...document.querySelectorAll<HTMLElement>(".hero, .sec")];
    const content = (section: Element) => section.querySelector(":scope > .w");

    const enter = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) content(entry.target)?.classList.add("in");
        }
      },
      { rootMargin: "-12% 0px" },
    );
    // Saiu por completo: rearma o efeito para a próxima vez.
    const leave = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) continue;
        const block = content(entry.target);
        block?.classList.remove("in");
        block?.classList.add("reveal");
      }
    });

    for (const section of sections) {
      leave.observe(section);
      enter.observe(section);
    }

    return () => {
      enter.disconnect();
      leave.disconnect();
      for (const section of sections) content(section)?.classList.remove("reveal", "in");
    };
  }, []);

  return null;
}

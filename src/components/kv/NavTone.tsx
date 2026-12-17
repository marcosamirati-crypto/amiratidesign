"use client";

import { useEffect } from "react";

/** Deixa a barra do topo escura quando ela passa por cima de uma seção preta (marcada com data-nav-dark). */
export default function NavTone() {
  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      const els = document.elementsFromPoint(window.innerWidth / 2, 24);
      const dark = els.some((el) => {
        const sec = (el as HTMLElement).closest?.("[data-nav-dark]") as HTMLElement | null;
        if (!sec) return false;
        // a capa só "escurece" no fim da rolagem
        if (sec.classList.contains("kv-hero")) return parseFloat(sec.style.getPropertyValue("--p") || "0") > 0.7;
        return true;
      });
      document.documentElement.dataset.nav = dark ? "dark" : "light";
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    check();
    const t = window.setTimeout(check, 120);
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      if (raf) cancelAnimationFrame(raf);
      window.clearTimeout(t);
      delete document.documentElement.dataset.nav;
    };
  }, []);
  return null;
}

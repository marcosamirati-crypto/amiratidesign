"use client";

import { useEffect, useRef } from "react";

/**
 * Cena "presa" ao rolar (estilo página de produto da Apple): a seção tem `height` (ex.: 220svh) e o conteúdo
 * fica fixo na tela (sticky) enquanto ela passa. O progresso da rolagem vira a variável CSS --p (0 → 1) na seção;
 * o CSS (styles/mad.css) anima tudo a partir dela. Sem JS, --p fica em 1 (estado final, tudo visível).
 */
export default function Scrub({
  children,
  height = "220svh",
  className = "",
  innerClassName = "",
  id,
  label,
  dark = false,
}: {
  children: React.ReactNode;
  height?: string;
  className?: string;
  innerClassName?: string;
  id?: string;
  label?: string;
  dark?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    let last = -1;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const run = r.height - window.innerHeight;
      const p = run > 0 ? Math.min(1, Math.max(0, -r.top / run)) : 1;
      if (Math.abs(p - last) > 0.0005) {
        last = p;
        el.style.setProperty("--p", p.toFixed(4));
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    el.dataset.live = "";
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={ref} id={id} aria-label={label} className={`scrub ${className}`} style={{ height }} data-nav-dark={dark ? "" : undefined}>
      <div className={`scrub-pin ${innerClassName}`}>{children}</div>
    </section>
  );
}

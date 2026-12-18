"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";

/** Botão fixo no canto inferior esquerdo: abre direto um chat no WhatsApp. Some enquanto a capa (logo) está na tela. */
export default function WhatsAppFab() {
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    const hero = document.querySelector(".mh");
    if (!hero) return;
    const io = new IntersectionObserver(([e]) => setHidden(e.intersectionRatio > 0.35), { threshold: [0, 0.35, 1] });
    io.observe(hero);
    return () => io.disconnect();
  }, []);
  return (
    <a
      href={site.whatsapp}
      target="_blank"
      rel="noreferrer"
      aria-label="Chamar no WhatsApp"
      data-no-glow
      className="wa-fab"
      data-hidden={hidden ? "" : undefined}
    >
      <svg viewBox="0 0 32 32" width="28" height="28" fill="currentColor" aria-hidden>
        <path d="M16.04 3C9.4 3 4 8.4 4 15.03c0 2.12.55 4.18 1.6 6L4 29l8.17-1.57a12 12 0 0 0 3.87.63h.01C22.7 28.06 28 22.66 28 16.03 28 9.4 22.68 3 16.04 3Zm0 22.03h-.01a10 10 0 0 1-3.4-.6l-.5-.2-4.85.93.96-4.72-.3-.5a9.9 9.9 0 0 1-1.5-5.27c0-5.5 4.5-9.97 10.05-9.97 5.5 0 9.95 4.47 9.95 9.97 0 5.5-4.45 9.97-9.9 9.97Zm5.47-7.46c-.3-.15-1.77-.88-2.05-.98-.27-.1-.47-.15-.67.15-.2.3-.77.98-.95 1.18-.17.2-.35.22-.65.07-.3-.15-1.27-.47-2.4-1.5a9 9 0 0 1-1.67-2.07c-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.5-.5-.67-.5h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.5 0 1.47 1.07 2.9 1.22 3.1.15.2 2.1 3.2 5.08 4.48.7.3 1.26.48 1.7.62.72.23 1.37.2 1.88.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
      </svg>
      <span className="wa-label">Chamar no WhatsApp</span>
    </a>
  );
}

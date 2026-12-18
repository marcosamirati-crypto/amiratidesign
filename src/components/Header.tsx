"use client";

import Link from "next/link";
import { site } from "@/content/site";

const nav = [
  { href: "/#trabalhos", label: "trabalhos" },
  { href: "/#feed", label: "feed" },
  { href: "/#fotos", label: "fotos" },
  { href: "/#sobre", label: "sobre" },
  { href: "/#contato", label: "contato" },
];

/**
 * Barra fina e translúcida no topo (como a da Apple): logo mad à esquerda, âncoras e o WhatsApp à direita.
 * Em telas estreitas vira "menu", que abre uma tela branca com os links em tipografia grande (sem JS: <details>).
 */
// fecha a tela do menu depois de escolher um link
const close = (e: React.MouseEvent<HTMLAnchorElement>) => e.currentTarget.closest("details")?.removeAttribute("open");

export default function Header() {
  return (
    <header data-no-glow className="gnav">
      <div className="container-x gnav-in">
        <Link href="/" className="gnav-logo" aria-label="mad, início">
          <span className="mad-logo" aria-hidden />
        </Link>
        <nav aria-label="Principal" className="gnav-links">
          {nav.map((n) => (
            <Link key={n.href} href={n.href}>
              {n.label}
            </Link>
          ))}
          <a href={site.whatsapp} target="_blank" rel="noreferrer" className="gnav-cta">
            orçamento
          </a>
        </nav>
        <details className="gnav-menu">
          <summary>menu</summary>
          <nav aria-label="Menu" className="gnav-sheet">
            {nav.map((n, i) => (
              <a key={n.href} href={n.href} onClick={close}>
                <small>0{i + 1}</small>
                {n.label}
              </a>
            ))}
            <a href={site.whatsapp} target="_blank" rel="noreferrer" className="gnav-sheet-cta">
              orçamento →
            </a>
          </nav>
        </details>
      </div>
    </header>
  );
}

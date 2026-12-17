import Link from "next/link";
import { site } from "@/content/site";

const nav = [
  { href: "/#trabalhos", label: "Trabalhos" },
  { href: "/fotografia", label: "Fotografia" },
  { href: "/#sobre", label: "Sobre" },
  { href: "/#contato", label: "Contato" },
];

/** Barra fina e translúcida no topo (como a da Apple): logo mad à esquerda, âncoras e o WhatsApp à direita. */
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
      </div>
    </header>
  );
}

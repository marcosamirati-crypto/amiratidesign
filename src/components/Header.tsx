import Link from "next/link";

const nav = [
  { href: "/#trabalhos", label: "Trabalhos" },
  { href: "/fotografia", label: "Fotografia" },
  { href: "/#sobre", label: "Sobre" },
  { href: "/#contato", label: "Contato" },
];

/** Âncoras da página e o portfólio de fotografia, em uma pílula de branco translúcido, fixa no topo. */
export default function Header() {
  return (
    <header data-no-glow className="nav-pill-wrap">
      <nav aria-label="Principal" className="nav-pill">
        <Link href="/" className="nav-logo" aria-label="mad, início">
          <span className="mad-logo" aria-hidden />
        </Link>
        {nav.map((n) => (
          <Link key={n.href} href={n.href} className="nav-link">
            {n.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}

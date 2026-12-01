"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { fotos, intro, ordem, sequencia, type Foto, type FotoId } from "@/content/fotografia";

const src = (id: string, size: 960 | 1920 | 3200) => `/fotografia/${id}-${size}.webp`;
const srcSet = (id: string) => `${src(id, 960)} 960w, ${src(id, 1920)} 1920w, ${src(id, 3200)} 3200w`;

/** "2026/07/22" → "22.07.2026" */
const dataLonga = (d: string) => d.split("/").reverse().join(".");

const LS_KEY = "fotografia:data";

/**
 * Portfólio de fotografia: lâminas brancas e cinzas como num livro, e a foto em tela cheia ao clicar.
 * O detalhe: o botão "Data" devolve a cada foto o carimbo amarelo da câmera, no canto, como ela saiu.
 */
export default function Galeria() {
  const [aberta, setAberta] = useState<number | null>(null);
  const [comData, setComData] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem(LS_KEY) === "1") setComData(true);
    } catch {}
  }, []);

  const alternarData = () => {
    setComData((v) => {
      try {
        localStorage.setItem(LS_KEY, v ? "0" : "1");
      } catch {}
      return !v;
    });
  };

  const abrir = (id: FotoId) => setAberta(ordem.indexOf(id));

  return (
    <div className={`fg-page${comData ? " fg-com-data" : ""}`}>
      <header className="fg-bar">
        <Link href="/" className="fg-voltar">
          <span aria-hidden>←</span> Amirati
        </Link>
        <button type="button" className="fg-toggle" aria-pressed={comData} onClick={alternarData}>
          <span className="fg-toggle-dot" aria-hidden />
          Data
        </button>
      </header>

      <section className="fg-intro" aria-labelledby="fg-titulo">
        <h1 id="fg-titulo" className="fg-titulo">
          {intro.title}
        </h1>
        <div className="fg-intro-side">
          <p className="fg-linha">{intro.line}</p>
          <p className="fg-meta">
            {ordem.length} fotografias <span aria-hidden>·</span> Fortaleza, CE
          </p>
        </div>
      </section>

      <main className="fg-laminas">
        {sequencia.map((l, i) => {
          if (l.kind === "full" || l.kind === "wide")
            return (
              <section key={i} className={`fg-lamina fg-${l.kind}`}>
                <Quadro foto={fotos[l.id]} onOpen={abrir} sizes={l.kind === "full" ? "100vw" : "(min-width: 768px) 86vw, 100vw"} prioridade={i === 0} />
              </section>
            );
          if (l.kind === "offset")
            return (
              <section key={i} className={`fg-lamina fg-offset fg-offset-${l.side}`}>
                <Quadro foto={fotos[l.id]} onOpen={abrir} sizes="(min-width: 768px) 62vw, 100vw" />
              </section>
            );
          return (
            <section key={i} className={`fg-lamina fg-${l.kind}${"tone" in l && l.tone ? " fg-tone" : ""}`}>
              {l.ids.map((id) => (
                <Quadro key={id} foto={fotos[id]} onOpen={abrir} sizes={l.kind === "trio" ? "(min-width: 768px) 30vw, 100vw" : "(min-width: 768px) 44vw, 100vw"} />
              ))}
            </section>
          );
        })}
      </main>

      <section className="fg-indice" aria-labelledby="fg-indice-titulo">
        <h2 id="fg-indice-titulo" className="fg-indice-titulo">
          Índice
        </h2>
        <ol className="fg-indice-lista">
          {ordem.map((id, i) => {
            const f = fotos[id];
            return (
              <li key={id}>
                <button type="button" onClick={() => setAberta(i)} className="fg-indice-item">
                  <span className="fg-indice-n">{String(i + 1).padStart(2, "0")}</span>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src(id, 960)} alt="" loading="lazy" decoding="async" width={f.w} height={f.h} style={{ background: f.color }} />
                  <span className="fg-indice-t">{f.title}</span>
                  <span className="fg-indice-d">
                    {dataLonga(f.date)}
                    {f.time ? ` · ${f.time.slice(0, 5)}` : ""}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </section>

      <footer className="fg-rodape">
        <p>Fotos de Marcos Amirati. Todos os direitos reservados.</p>
        <Link href="/#contato" className="fg-rodape-link">
          Fale comigo <span aria-hidden>→</span>
        </Link>
      </footer>

      {aberta !== null && <Visor indice={aberta} setIndice={setAberta} comData={comData} />}
    </div>
  );
}

function Carimbo({ foto }: { foto: Foto }) {
  return (
    <span className="fg-carimbo" aria-hidden>
      {foto.date}
      {foto.time ? `  ${foto.time}` : ""}
    </span>
  );
}

function Quadro({ foto, onOpen, sizes, prioridade = false }: { foto: Foto; onOpen: (id: FotoId) => void; sizes: string; prioridade?: boolean }) {
  const [ok, setOk] = useState(false);
  const ref = useRef<HTMLImageElement>(null);
  useEffect(() => {
    if (ref.current?.complete) setOk(true);
  }, []);
  return (
    <figure className="fg-quadro">
      <button type="button" className="fg-abrir" onClick={() => onOpen(foto.id as FotoId)} aria-label={`Ampliar: ${foto.title}`}>
        <span className="fg-img-wrap" style={{ aspectRatio: `${foto.w} / ${foto.h}`, background: foto.color }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            ref={ref}
            src={src(foto.id, 1920)}
            srcSet={srcSet(foto.id)}
            sizes={sizes}
            alt={foto.alt}
            width={foto.w}
            height={foto.h}
            loading={prioridade ? "eager" : "lazy"}
            fetchPriority={prioridade ? "high" : "auto"}
            decoding="async"
            onLoad={() => setOk(true)}
            className={ok ? "is-ok" : ""}
            draggable={false}
          />
          <Carimbo foto={foto} />
        </span>
      </button>
      <figcaption className="fg-legenda">
        <span>{foto.title}</span>
        <span className="fg-legenda-d">{dataLonga(foto.date)}</span>
      </figcaption>
    </figure>
  );
}

function Visor({ indice, setIndice, comData }: { indice: number; setIndice: (i: number | null) => void; comData: boolean }) {
  const foto = fotos[ordem[indice]];
  const total = ordem.length;
  const fechar = useCallback(() => setIndice(null), [setIndice]);
  const ir = useCallback((d: number) => setIndice((indice + d + total) % total), [indice, total, setIndice]);
  const dialogo = useRef<HTMLDivElement>(null);
  const toque = useRef<number | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") fechar();
      if (e.key === "ArrowRight") ir(1);
      if (e.key === "ArrowLeft") ir(-1);
    };
    window.addEventListener("keydown", onKey);
    const antes = document.activeElement as HTMLElement | null;
    document.documentElement.style.overflow = "hidden";
    dialogo.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      antes?.focus?.();
    };
  }, [fechar, ir]);

  // pré-carrega as vizinhas
  useEffect(() => {
    for (const d of [1, -1]) {
      const img = new Image();
      img.src = src(ordem[(indice + d + total) % total], 3200);
    }
  }, [indice, total]);

  return (
    <div
      ref={dialogo}
      className={`fg-visor${comData ? " fg-com-data" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label={foto.title}
      tabIndex={-1}
      onTouchStart={(e) => (toque.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (toque.current === null) return;
        const dx = e.changedTouches[0].clientX - toque.current;
        if (Math.abs(dx) > 50) ir(dx < 0 ? 1 : -1);
        toque.current = null;
      }}
    >
      <div className="fg-visor-topo">
        <span className="fg-visor-n">
          {String(indice + 1).padStart(2, "0")} / {total}
        </span>
        <button type="button" className="fg-visor-fechar" onClick={fechar}>
          Fechar
        </button>
      </div>

      <div className="fg-visor-palco" onClick={(e) => e.target === e.currentTarget && fechar()}>
        <span className="fg-visor-img" key={foto.id} style={{ aspectRatio: `${foto.w} / ${foto.h}`, background: foto.color, "--r": foto.w / foto.h } as React.CSSProperties}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src(foto.id, 3200)} alt={foto.alt} width={foto.w} height={foto.h} draggable={false} />
          <Carimbo foto={foto} />
        </span>
      </div>

      <div className="fg-visor-base">
        <button type="button" className="fg-seta" onClick={() => ir(-1)} aria-label="Foto anterior">
          ←
        </button>
        <p className="fg-visor-legenda">
          <span>{foto.title}</span>
          <span className="fg-legenda-d">
            {dataLonga(foto.date)}
            {foto.time ? ` · ${foto.time.slice(0, 5)}` : ""}
          </span>
        </p>
        <button type="button" className="fg-seta" onClick={() => ir(1)} aria-label="Próxima foto">
          →
        </button>
      </div>
    </div>
  );
}

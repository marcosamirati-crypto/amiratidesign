import Scrub from "./Scrub";

/**
 * Capa = o KV "mad for people": fundo cinza de estúdio, "mad / for / people" enorme em branco, legendas pequenas
 * nos cantos e a mão com a caneta (recorte da foto do KV) por cima do texto.
 * Ao carregar: as palavras sobem e a mão entra pela esquerda. Ao rolar: a mão avança, as palavras se afastam
 * e o fundo escurece até o preto da próxima cena.
 */
export default function KvHero() {
  return (
    <Scrub id="capa" label="Capa" height="210svh" className="kv-hero" dark>
      <div className="kv-stage">
        <div className="kv-poster">
          <h1 className="sr-only">mad for people. Marcos Amirati, designer, Fortaleza.</h1>
          <span className="kv-word kv-mad" aria-hidden>
            <span>mad</span>
          </span>
          <span className="kv-word kv-for" aria-hidden>
            <span>for</span>
          </span>
          <span className="kv-word kv-people" aria-hidden>
            <span>people</span>
          </span>

          <p className="kv-cap kv-cap-1" aria-hidden>
            <span className="kv-cap-l">
              <span className="mad-logo kv-cap-logo" />
              marcos amirati, designer
            </span>
            <span>fortaleza, ce</span>
          </p>
          <p className="kv-cap kv-cap-2" aria-hidden>
            <span className="font-bold">[mad]</span>
            <span>design for people</span>
          </p>

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/mad/kv/mao.webp" alt="" aria-hidden width={2076} height={1102} className="kv-hand" draggable={false} fetchPriority="high" />

          <span className="mad-logo kv-logo" aria-hidden />
        </div>
      </div>
      <a href="#manifesto" className="kv-scroll" aria-label="Rolar para baixo">
        <span>role</span>
        <svg width="14" height="22" viewBox="0 0 14 22" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
          <path d="M7 1v19M1 14l6 6 6-6" />
        </svg>
      </a>
      <div className="kv-fade" aria-hidden />
    </Scrub>
  );
}

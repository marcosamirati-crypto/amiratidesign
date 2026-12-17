import Scrub from "./Scrub";

/**
 * O segundo KV: o cartão branco da MAD atrás e o retrato P&B (recortado) na frente. Ao rolar, cartão e retrato
 * sobem em velocidades diferentes (paralaxe) até formar a composição do KV.
 */
export default function KvPortrait() {
  return (
    <Scrub id="sobre" label="Retrato" height="200svh" className="kv-portrait scroll-mt-0">
      <div className="kvp-stage">
        <div className="kvp-frame">
          <div className="kvp-card">
            <span className="mad-logo kvp-logo" aria-hidden />
            <span className="kvp-t kvp-tr">fortaleza, ce</span>
          </div>
          <span className="kvp-t kvp-bl font-bold" aria-hidden>[mad]</span>
          <span className="kvp-t kvp-br" aria-hidden>design for people</span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/mad/kv/retrato.webp"
            alt="Retrato em preto e branco de Marcos Amirati, de frente, cabelo descolorido curto e camiseta preta"
            width={1400}
            height={1653}
            loading="lazy"
            className="kvp-person"
            draggable={false}
          />
        </div>
        <p className="kvp-side kvp-side-l" aria-hidden>
          marcos
          <br />
          amirati
          <br />
          designer
        </p>
        <p className="kvp-side kvp-side-r" aria-hidden>
          m.
          <br />
          a.
          <br />
          d.
        </p>
      </div>
    </Scrub>
  );
}

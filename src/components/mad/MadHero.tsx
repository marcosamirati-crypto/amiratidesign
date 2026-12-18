/**
 * Capa da home, igual à versão que o Marcos montou no Photoshop.
 * Tela deitada (computador, iPad deitado): o logo mad ocupa toda a largura, legendas embaixo.
 * Tela em pé (celular, iPad em pé): legendas no topo, logo largo e "mad / for people" em regular.
 * Tudo entra em cortes secos (sem crescer nem deslizar).
 */
export default function MadHero() {
  return (
    <section className="mh" aria-label="mad · design for people">
      <div className="mh-cap mh-top">
        <p>
          marcos amirati
          <br />
          designer
        </p>
        <p className="mh-r">
          fortaleza, ce
          <br />
          2026
        </p>
      </div>
      <h1 className="mh-logo">
        <span className="sr-only">mad, marcos amirati designer</span>
      </h1>
      <p className="mh-tx" aria-hidden>
        mad
        <br />
        for people
      </p>
      <div className="mh-cap mh-foot">
        <p>
          <b>[mad]</b>
        </p>
        <p className="mh-r">design for people</p>
      </div>
    </section>
  );
}

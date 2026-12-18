import Scrub from "@/components/kv/Scrub";

/**
 * Cena tipográfica presa ao rolar: "maluco / por pessoas. / mad / for people." em degraus.
 * As linhas entram de lados alternados e param alinhadas; a última troca o fundo para preto.
 */
export default function TypeBand() {
  return (
    <Scrub id="mad" label="maluco por pessoas, mad for people" height="220svh" className="tb">
      <div className="tb-in container-x">
        <p className="tb-cap">
          <span>/ mad</span>
          <span>marcos amirati designer</span>
        </p>
        <p className="tb-lines" aria-hidden>
          <span className="tb-l tb-1">maluco</span>
          <span className="tb-l tb-2">
            <i>por</i> pessoas.
          </span>
          <span className="tb-l tb-3">mad</span>
          <span className="tb-l tb-4">
            <i>for</i> people.
          </span>
        </p>
        <p className="tb-cap">
          <span />
          <span>[mad] · fortaleza, ce</span>
        </p>
      </div>
    </Scrub>
  );
}

import Reveal from "./Reveal";
import SectionHead from "./mad/SectionHead";
import { about } from "@/content/site";

/** Sobre: abertura 04, o nome em tamanho grande (regular + bold) e o texto em coluna. */
export default function About() {
  return (
    <section id="sobre" className="scroll-mt-12 pb-24 md:pb-40">
      <div className="container-x">
        <SectionHead n="04" word="sobre" fit={2.53} note="brand designer · art director" />
        <Reveal>
          <p className="ab-big">
            <span className="ab-l">sou</span> amirati,
            <br />
            <span className="ab-l">brand designer e</span>
            <br />
            art director <span className="ab-l">de</span> fortaleza.
          </p>
        </Reveal>
        <div className="mt-16 grid items-start gap-12 md:mt-24 md:grid-cols-12 md:gap-16">
          <Reveal className="md:col-span-3">
            <p className="lc text-sm text-muted">/ quem sou</p>
          </Reveal>
          <Reveal className="md:col-span-8 md:col-start-5" delay={60}>
            <div className="max-w-2xl space-y-5 text-lg text-muted md:text-xl">
              {about.text.map((t) => <p key={t}>{t}</p>)}
            </div>
            <div className="mt-12">
              <h3 className="lc mb-4 text-sm text-muted">Softwares</h3>
              <ul className="flex flex-wrap gap-3">
                {about.softwares.map((s) => (
                  <li
                    key={s.short}
                    title={s.name}
                    className="grid size-14 place-items-center border border-fg text-lg font-semibold"
                  >
                    <span aria-hidden>{s.short}</span>
                    <span className="sr-only">{s.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

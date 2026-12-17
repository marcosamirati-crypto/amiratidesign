import Reveal from "./Reveal";
import { about } from "@/content/site";

/** Texto do "sobre", logo depois da cena do retrato (o retrato do KV substitui a foto antiga). */
export default function About() {
  return (
    <section id="sobre-texto" className="scroll-mt-12 py-24 md:py-40">
      <div className="container-x">
        <Reveal><p className="lc mb-8 text-sm text-muted">/ Sobre</p></Reveal>
        <div className="grid items-start gap-12 md:grid-cols-12 md:gap-16">
          <Reveal className="md:col-span-6">
            <h2 className="display text-4xl md:text-6xl">{about.title}</h2>
          </Reveal>
          <Reveal className="md:col-span-6" delay={60}>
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

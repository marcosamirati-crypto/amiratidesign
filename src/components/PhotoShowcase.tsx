import Link from "next/link";
import Reveal from "./Reveal";
import SectionHead from "./mad/SectionHead";
import { fotografia } from "@/content/site";
import { fotos } from "@/content/fotografia";
import type { Project } from "@/lib/types";

// Três fotos do portfólio de fotografia (/fotografia) que abrem a seção quando não há projetos de fotografia no admin.
const capa = [fotos["0501"], fotos["0366"], fotos["0529"]];

/**
 * Seção de fotografia: chama para o portfólio de fotografia (/fotografia). Se houver projetos do tipo "Fotografia"
 * no admin, as fotos deles aparecem em grade (ordem da lista do admin); senão, três fotos do portfólio.
 */
export default function PhotoShowcase({ projects }: { projects: Project[] }) {
  const photos = projects.flatMap((p) =>
    (p.images.length ? p.images : p.cover_url ? [p.cover_url] : []).map((src) => ({ src, project: p })),
  );

  return (
    <section id="fotos" className="scroll-mt-12 pb-24 md:pb-40">
      <div className="container-x">
        <SectionHead n="03" word="fotos" fit={2.27} note="fotografia em p&b" />
        <Reveal className="sh-lead">
          <p className="sh-stmt lowercase">{fotografia.title}</p>
          <div className="grid gap-6">
            <p className="mad-sub">{fotografia.aside}</p>
            <Link href="/fotografia" className="btn lc inline-flex w-fit items-center gap-2 border-b border-fg pb-1 text-[1.05rem] font-medium">
              Ver todas as fotos <span aria-hidden>→</span>
            </Link>
          </div>
        </Reveal>

        {photos.length > 0 ? (
          <div className="grid grid-cols-1 items-start gap-3 sm:grid-cols-2 md:gap-5 lg:grid-cols-3">
            {photos.map(({ src, project }, i) => (
              <Reveal key={src + i} delay={(i % 3) * 50}>
                <Link href={`/projetos/${project.slug}`} className="card block" aria-label={`Ver fotografias: ${project.title}`}>
                  <div className="card-img mono overflow-hidden bg-surface-2">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={src} alt={`Fotografia — ${project.title}`} className="block w-full" loading="lazy" />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 items-center gap-3 md:grid-cols-12 md:gap-5">
            {capa.map((f, i) => (
              <Reveal key={f.id} delay={i * 60} className={i === 0 ? "md:col-span-5" : i === 1 ? "md:col-span-3" : "md:col-span-4"}>
                <Link href="/fotografia" className="card block" aria-label={`Abrir o portfólio de fotografia: ${f.title}`}>
                  <div className="card-img mono overflow-hidden" style={{ background: f.color }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`/fotografia/${f.id}-960.webp`}
                      srcSet={`/fotografia/${f.id}-960.webp 960w, /fotografia/${f.id}-1920.webp 1920w`}
                      sizes="(min-width: 768px) 34vw, 100vw"
                      alt={f.alt}
                      width={f.w}
                      height={f.h}
                      className="block h-auto w-full"
                      loading="lazy"
                    />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

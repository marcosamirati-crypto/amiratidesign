import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import About from "@/components/About";
import Manifesto from "@/components/kv/Manifesto";
import MadHero from "@/components/mad/MadHero";
import SectionHead from "@/components/mad/SectionHead";
import TypeBand from "@/components/mad/TypeBand";
import PhotoShowcase from "@/components/PhotoShowcase";
import ProjectCard from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";
import SobreMais from "@/components/SobreMais";
import SocialShowcase from "@/components/SocialShowcase";
import { getPublishedProjects } from "@/lib/data";

export const revalidate = 60;

/**
 * Capa (logo gigante), manifesto curto e cinco aberturas tipográficas: 01 trabalhos, 02 feed, 03 fotos,
 * 04 sobre e 05 contato. Três âncoras: TRABALHOS (identidades em duas colunas, posts e fotografia), SOBRE (quem sou, experiência,
 * serviços, entregáveis e processo) e CONTATO.
 */
export default async function Home() {
  const all = await getPublishedProjects();
  const socialProjects = all.filter((p) => p.type === "social-media");
  const photoProjects = all.filter((p) => p.type === "fotografia");
  const projects = all.filter((p) => p.type !== "social-media" && p.type !== "fotografia");

  return (
    <>
      <MadHero />
      <Manifesto />

      {/* TRABALHOS */}
      <section id="trabalhos" className="scroll-mt-12 pb-24 md:pb-40">
        <div className="container-x">
          <SectionHead n="01" word="trabalhos" fit={4.14} note="identidade visual" />
          <Reveal className="sh-lead">
            <p className="sh-stmt">
              identidades que <b>falam com gente.</b>
            </p>
            <p className="mad-sub">Sistemas de marca feitos pra quem olha, quem usa e quem sente.</p>
          </Reveal>
          {projects.length === 0 ? (
            <p className="text-muted">Em breve, novos projetos por aqui.</p>
          ) : (
            <div className="grid gap-x-8 gap-y-16 md:grid-cols-2">
              {projects.map((p, i) => (
                <Reveal key={p.id} delay={(i % 2) * 60} className="grow-in">
                  <ProjectCard project={p} />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
      <SocialShowcase projects={socialProjects} />
      <PhotoShowcase projects={photoProjects} />

      <TypeBand />

      {/* SOBRE */}
      <About />
      <Experience />
      <SobreMais />

      {/* CONTATO */}
      <Contact />
    </>
  );
}

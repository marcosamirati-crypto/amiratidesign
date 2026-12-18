import ContactForm from "./ContactForm";
import Reveal from "./Reveal";
import SectionHead from "./mad/SectionHead";
import { site } from "@/content/site";

/** Seção de contato reutilizável (home + páginas de projeto). */
export default function Contact() {
  return (
    <section id="contato" data-nav-dark className="sec-dark scroll-mt-12 pb-24 md:pb-40">
      <div className="container-x">
        <SectionHead n="05" word="contato" fit={3.38} note="fortaleza, ce · brasil" />
      </div>
      <div className="container-x mt-10 grid gap-16 md:mt-16 md:grid-cols-2">
        <Reveal>
          <p className="sh-stmt">
            vamos fazer sua marca <b>ser lembrada?</b>
          </p>
          <a
            href={site.whatsapp}
            target="_blank"
            rel="noreferrer"
            className="btn lc mt-10 inline-block bg-accent px-8 py-4 text-base font-medium text-on-accent"
          >
            Falar no WhatsApp
          </a>
          <p className="mt-10 space-y-1 text-muted">
            <a href={`mailto:${site.email}`} className="link-u block text-fg">
              {site.email}
            </a>
            <a href={site.instagramUrl} target="_blank" rel="noreferrer" className="link-u block">
              {site.instagram}
            </a>
            <a href={site.linkedinUrl} target="_blank" rel="noreferrer" className="link-u block">
              {site.linkedin}
            </a>
            <a href={site.whatsapp} target="_blank" rel="noreferrer" className="link-u block">
              {site.phone}
            </a>
          </p>
        </Reveal>
        <Reveal delay={80} className="md:pt-16">
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
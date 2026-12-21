import type { PointerEvent } from "react";
import { pageHref, type Language } from "../language";
import "./about-danilo.css";

const copy = {
  en: {
    role: "Commercial real estate at WYN Group",
    intro: "I help owners and tenants evaluate a property by looking at what it earns and how people use it.",
    talk: "Talk with me",
    studies: "Property studies",
    practice: "I work with investors and business owners across the Twin Cities on retail and industrial properties, neighborhood shopping centers and redevelopment. For a restaurant, childcare center or nonprofit, I start by walking the space the way a customer or family would.",
    background: "My background in technology and cybersecurity shapes how I verify property information, test assumptions and trace the numbers behind a decision back to their sources.",
    ai: "Explore my AI work",
    team: "Meet the WYN Group team",
  },
  es: {
    role: "Bienes raíces comerciales en WYN Group",
    intro: "Ayudo a propietarios e inquilinos a evaluar un inmueble según los ingresos que genera y el uso que le dan las personas.",
    talk: "Hablemos",
    studies: "Ver mis estudios",
    practice: "Trabajo con inversionistas y empresarios en el área de Minneapolis y Saint Paul. Me especializo en locales comerciales, naves industriales, centros comerciales de barrio y proyectos de reconversión. Para un restaurante, una guardería o una organización sin fines de lucro, empiezo por recorrer el lugar como lo haría un cliente o una familia.",
    background: "Mi experiencia en tecnología y ciberseguridad influye en cómo verifico los datos de una propiedad, compruebo los supuestos y reviso el origen de las cifras que sustentan una decisión.",
    ai: "Ver mis proyectos de IA",
    team: "Conoce al equipo de WYN Group",
  },
};

// Hero 50's two-line signature catches the light under the pointer.
function illuminateName(event: PointerEvent<HTMLHeadingElement>) {
  if (event.pointerType !== "mouse") return;
  const name = event.currentTarget;
  const bounds = name.getBoundingClientRect();
  name.style.setProperty("--spot-x", event.clientX - bounds.left + "px");
  name.style.setProperty("--spot-y", event.clientY - bounds.top + "px");
}

export default function AboutDanilo({ lang }: { lang: Language }) {
  const t = copy[lang];
  return (
    <section className="about-section" id="record" aria-labelledby="about-title">
      <div className="container about-layout">
        <figure className="broker-portrait">
          <picture>
            <source type="image/avif" srcSet="/danilo-headshot-320.avif 320w, /danilo-headshot-640.avif 640w, /danilo-headshot-960.avif 960w" sizes="(max-width: 700px) 74vw, 42vw" />
            <img src="/danilo-headshot-640.webp" alt="Danilo Ojeda" width="640" height="1803" loading="lazy" />
          </picture>
        </figure>
        <div className="about-copy">
          <p className="about-role">{t.role}</p>
          <h2 id="about-title" onPointerMove={illuminateName}>
            <span className="sr-only">{lang === "es" ? "Sobre " : "About "}</span>Danilo <span className="surname">Ojeda</span>
          </h2>
          <p className="about-intro">{t.intro}</p>
          <div className="cover-actions">
            <a href="#contact">{t.talk}<span className="arrow down" aria-hidden="true" /></a>
            <a href="#work">{t.studies}</a>
          </div>
        </div>
      </div>
      <div className="about-background">
        <div className="container">
          <div>
            <p>{t.practice}</p>
            <a className="text-link" href="https://www.wyngroup.com/team">{t.team}<span className="arrow northeast" aria-hidden="true" /></a>
          </div>
          <div>
            <p>{t.background}</p>
            <a className="text-link" href={pageHref("/ai-work", lang)}>{t.ai}<span className="arrow northeast" aria-hidden="true" /></a>
          </div>
        </div>
      </div>
    </section>
  );
}

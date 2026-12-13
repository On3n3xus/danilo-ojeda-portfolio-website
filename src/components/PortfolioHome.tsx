import { pageHref, type Language } from "../language";
import AsiaMallWalkthrough from "./AsiaMallWalkthrough";
import BrokerageContact from "./BrokerageContact";
import { HomepageOpportunities } from "./BrokerageOpportunities";
import PropertyStudies from "./PropertyStudies";
import SkylineHero from "./SkylineHero";

const copy = {
  en: {
    title: ["Commercial", "Real estate"],
    byline: "WYN Group · Twin Cities, MN",
    deck: "I evaluate Twin Cities properties for owners, investors, and businesses choosing their next space.",
    studiesAction: "Explore property studies",
    about: "About Danilo",
    pathways: "Property and space inquiries",
    owner: "I have a property",
    ownerHint: "See what a buyer is looking for",
    tenant: "I’m looking for space",
    tenantHint: "Tell me what you need",
    studies: "Property studies",
    studiesIntro: "Three Twin Cities properties, each with a different question about redevelopment, storefront access, or the way customers move through a building.",
    focus: "Property focus",
    sectors: ["Retail & industrial", "Neighborhood shopping centers", "Nonprofit spaces", "Office space", "Restaurant & food service", "Redevelopment"],
    skyline: "The Mississippi River and bridges leading into downtown Minneapolis",
    aboutLead: "I work in commercial real estate at WYN Group in the Twin Cities.",
    practice: "My focus includes retail and industrial properties, neighborhood shopping centers, and redevelopment. I also look at how spaces fit specific uses, from restaurants and childcare centers to nonprofits. I start with what a property earns today, how people use it, and what it would take to make it work for the next owner or tenant.",
    background: "My background in technology and cybersecurity informs how I verify property information, test assumptions, and trace the numbers behind a decision back to their sources.",
    ai: "Explore my AI work",
    team: "Meet the WYN Group team",
  },
  es: {
    title: ["Inmuebles", "comerciales"],
    byline: "WYN Group · Minneapolis y Saint Paul, MN",
    deck: "Evalúo propiedades en el área de Minneapolis y Saint Paul para propietarios, inversionistas y empresas que buscan su próximo local.",
    studiesAction: "Ver estudios de propiedades",
    about: "Sobre Danilo",
    pathways: "Consultas sobre propiedades y espacios",
    owner: "Tengo una propiedad",
    ownerHint: "Consulta qué busca un comprador",
    tenant: "Busco un espacio",
    tenantHint: "Cuéntame qué necesitas",
    studies: "Estudios de propiedades",
    studiesIntro: "Tres propiedades del área de Minneapolis y Saint Paul. En cada una analizo una pregunta distinta sobre la reconversión del inmueble, el acceso a un local o el recorrido de los clientes.",
    focus: "Tipos de propiedades",
    sectors: ["Locales comerciales y naves industriales", "Centros comerciales de barrio", "Espacios para entidades sin fines de lucro", "Oficinas", "Restaurantes y servicios de comida", "Propiedades para reconversión"],
    skyline: "El río Misisipi y los puentes que conducen al centro de Minneapolis",
    aboutLead: "Trabajo en bienes raíces comerciales con WYN Group en el área de Minneapolis y Saint Paul.",
    practice: "Me especializo en inmuebles comerciales e industriales, centros comerciales de barrio y proyectos de reconversión. También evalúo si un espacio se adapta a un uso específico, como un restaurante, una guardería o una organización sin fines de lucro. Empiezo por los ingresos actuales de la propiedad, cómo la utiliza la gente y qué necesitaría el próximo propietario o inquilino para aprovecharla.",
    background: "Mi experiencia en tecnología y ciberseguridad influye en cómo verifico los datos de una propiedad, pongo a prueba los supuestos y compruebo el origen de las cifras que sustentan cada decisión.",
    ai: "Ver mis proyectos de IA",
    team: "Conoce al equipo de WYN Group",
  },
};
const sectorIcons = [
  "M3 10 5 4h14l2 6M3 10h18M5 10v10h14V10M8 20v-6h5v6M9 4l-1 6m7-6 1 6",
  "M3 7h18v13H3zM3 11h18M9 11v9m6-9v9M6 4h12",
  "m3 11 9-7 9 7M5 10v10h14V10M9 20v-6h6v6",
  "M3 21h18M5 21V3h14v18M9 7h1m4 0h1m-6 4h1m4 0h1m-5 10v-5h4v5",
  "M4 4v5a3 3 0 0 0 6 0V4M7 4v16M19 4c-3 2-4 5-4 9h4m0-9v16",
  "m3 9 9-5 9 5-9 5zM3 13l9 5 9-5M3 17l9 5 9-5",
];

export default function PortfolioHome({ lang }: { lang: Language }) {
  const t = copy[lang];
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <SkylineHero lang={lang} />
        <div className="portrait-orbit" aria-hidden="true" />
        <figure className="hero-portrait">
          <picture>
            <source type="image/avif" srcSet="/danilo-headshot-320.avif 320w, /danilo-headshot-640.avif 640w, /danilo-headshot-960.avif 960w" sizes="(max-width: 620px) 68vw, 36vw" />
            <img src="/danilo-headshot-640.webp" alt="Danilo Ojeda" width="640" height="1803" fetchPriority="high" />
          </picture>
        </figure>
        <div className="container hero-content">
          <p className="hero-byline"><span aria-hidden="true" />{t.byline}</p>
          <h1 id="hero-title"><span className="sr-only">Danilo Ojeda | Twin Cities </span><span>{t.title[0]}</span> <span>{t.title[1]}</span></h1>
          <p className="hero-deck">{t.deck}</p>
          <div className="hero-actions">
            <a className="hero-button" href="#work">{t.studiesAction}<span className="arrow northeast" aria-hidden="true" /></a>
            <a className="hero-secondary" href="#record">{t.about}<span className="arrow down" aria-hidden="true" /></a>
          </div>
        </div>
        <p className="portrait-credit"><span>Danilo Ojeda</span>WYN Group</p>
      </section>

      <nav className="container client-paths" aria-label={t.pathways}>
        <a href="#client-search"><strong>{t.owner}</strong><small>{t.ownerHint}</small><span className="arrow down" aria-hidden="true" /></a>
        <a href="#tenant-contact"><strong>{t.tenant}</strong><small>{t.tenantHint}</small><span className="arrow down" aria-hidden="true" /></a>
      </nav>

      <HomepageOpportunities lang={lang} />
      <section className="studies-section" id="work" aria-labelledby="studies-title">
        <div className="container">
          <div className="section-intro">
            <h2 id="studies-title">{t.studies}</h2>
            <p>{t.studiesIntro}</p>
          </div>
          <PropertyStudies lang={lang} />
        </div>
      </section>
      <AsiaMallWalkthrough lang={lang} />

      <aside className="container practice-strip" aria-labelledby="practice-title">
        <h2 id="practice-title">{t.focus}</h2>
        <ul>
          {t.sectors.map((label, index) => <li key={label}><svg aria-hidden="true" viewBox="0 0 24 24"><path d={sectorIcons[index]} /></svg>{label}</li>)}
        </ul>
      </aside>
      <section className="about-section" id="record" aria-labelledby="about-title">
        <div className="container about-layout">
          <figure className="portrait">
            <img src="/images/twin-cities-hero.webp" alt={t.skyline} loading="lazy" width="2080" height="920" />
            <figcaption>Minneapolis, Minnesota</figcaption>
          </figure>
          <div className="about-copy">
            <h2 id="about-title">{t.about}</h2>
            <p className="about-lead">{t.aboutLead}</p>
            <p>{t.practice}</p><p>{t.background}</p>
            <a className="text-link" href={pageHref("/ai-work", lang)}>{t.ai}<span className="arrow northeast" aria-hidden="true" /></a>
            <a className="text-link" href="https://www.wyngroup.com/team">{t.team}<span className="arrow northeast" aria-hidden="true" /></a>
          </div>
        </div>
      </section>
      <BrokerageContact lang={lang} />
    </>
  );
}

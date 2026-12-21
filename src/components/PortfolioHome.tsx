import type { Language } from "../language";
import AboutDanilo from "./AboutDanilo";
import AsiaMallWalkthrough from "./AsiaMallWalkthrough";
import BrokerageContact from "./BrokerageContact";
import { HomepageOpportunities } from "./BrokerageOpportunities";
import PropertyStudies from "./PropertyStudies";
import SkylineHero from "./SkylineHero";

const copy = {
  en: {
    pathways: "Property and space inquiries",
    owner: "I have a property",
    ownerHint: "Discuss selling or finding a tenant",
    tenant: "I’m looking for space",
    tenantHint: "Tell me what you need",
    studies: "Property studies",
    studiesIntro: "Three Twin Cities properties, each with a different question about redevelopment, storefront access, or the way customers move through a building.",
    focus: "Property focus",
    sectors: ["Retail & industrial", "Neighborhood shopping centers", "Nonprofit spaces", "Office space", "Restaurant & food service", "Redevelopment"],
  },
  es: {
    pathways: "Consultas sobre propiedades y espacios",
    owner: "Tengo una propiedad",
    ownerHint: "Quiero vender o encontrar un inquilino",
    tenant: "Busco un espacio",
    tenantHint: "Cuéntame qué necesitas",
    studies: "Estudios de propiedades",
    studiesIntro: "Tres propiedades del área de Minneapolis y Saint Paul. En cada una analizo una pregunta distinta sobre la reconversión del inmueble, el acceso a un local o el recorrido de los clientes.",
    focus: "Tipos de propiedades",
    sectors: ["Locales comerciales y naves industriales", "Centros comerciales de barrio", "Espacios para entidades sin fines de lucro", "Oficinas", "Restaurantes y servicios de comida", "Propiedades para reconversión"],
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
      <SkylineHero lang={lang} />

      <nav className="container client-paths" aria-label={t.pathways}>
        <a href="#owner-contact"><strong>{t.owner}</strong><small>{t.ownerHint}</small><span className="arrow down" aria-hidden="true" /></a>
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
      <AboutDanilo lang={lang} />
      <BrokerageContact lang={lang} />
    </>
  );
}

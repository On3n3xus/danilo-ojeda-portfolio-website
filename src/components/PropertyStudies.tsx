import { useRef, useState } from "react";
import { inquiryEmail, ownerInquiry, ownerInquiryEs, tenantInquiry, tenantInquiryEs } from "../data/brokerageContact";
import type { Language } from "../language";
import "./study-map.css";

const studies = [
  {
    id: "burnsville-center",
    title: "Burnsville Center",
    audience: "Owners & investors",
    city: "Burnsville, MN",
    image: "/images/burnsville-center-front-aerial.webp",
    imageAlt: "Burnsville Center’s north entrance tower and the parking lot leading to Entrance 4, seen from above",
    imageCaption: "April 2025",
    landmarks: [
      {
        x: 47, y: 45,
        en: { label: "Entrance 4", note: "If construction closed this entrance, how far would customers have to walk to reach the nearest open door?" },
        es: { label: "Entrada 4", note: "Si las obras cerraran esta entrada, ¿cuánto tendrían que caminar los clientes hasta la puerta abierta más cercana?" },
      },
      {
        x: 29, y: 76,
        en: { label: "Shared parking", note: "Check the parking agreements before counting any of these stalls as potential building sites." },
        es: { label: "Estacionamiento compartido", note: "Revisaría los acuerdos de estacionamiento antes de contar con este terreno para nuevas construcciones." },
      },
      {
        x: 78, y: 55,
        en: { label: "Adjacent building", note: "Compare the parcel map with the leases. Which owner would need to approve changes to the drive between the buildings?" },
        es: { label: "Edificio contiguo", note: "Compararía el plano catastral con los contratos. ¿Qué propietario tendría que aprobar los cambios en la vía entre los edificios?" },
      },
    ],
    earthView: "https://earth.google.com/web/@44.74458,-93.28769,308a,340d,35y,180h,62t,0r",
    takeaway: "Start with the income the mall earns today. Future value depends on which parcels an owner controls and when work can begin.",
    context: "WYN Group and its partners acquired the main mall and much of its parking in 2023. Several anchor properties had separate owners. The city’s plan covers a broader stretch of County Road 42 and envisions a mix of housing, retail, and public space.",
    sources: [
      { href: "https://www.wyngroup.com/projects/burnsville-center-redevelopment", en: "WYN project brief", es: "Descripción del proyecto de WYN" },
      { href: "https://www.burnsvillemn.gov/1978/Burnsville-Center-Village-Redevelopment", en: "City redevelopment plan", es: "Plan municipal de reurbanización" },
    ],
    approach: "I’d start by estimating what the mall earns under existing leases. Then I’d map which parcels an owner controls and test what happens to cash flow if a construction phase starts a year late.",
    diligence: [
      "Check the rent roll against collections, lease expirations, and operating expenses.",
      "Identify who controls entrances, shared parking, and approvals for each phase.",
      "Price the work and carrying costs before counting income from a future tenant.",
    ],
    contact: "Discuss an investment property",
    email: ownerInquiry,
    es: {
      audience: "Propietarios e inversionistas",
      imageAlt: "Vista aérea de la torre del acceso norte de Burnsville Center y del estacionamiento que lleva a la entrada 4",
      imageCaption: "Abril de 2025",
      takeaway: "Partiría de los ingresos actuales del centro comercial. Su valor futuro depende de qué parcelas controla el propietario y de cuándo puede empezar la obra.",
      context: "En 2023, WYN Group y sus socios adquirieron el edificio principal del centro comercial y gran parte del estacionamiento. Varias tiendas ancla pertenecían a otros propietarios. El plan municipal abarca un tramo más amplio de County Road 42 y contempla viviendas, comercios y espacios públicos.",
      approach: "Primero estimaría los ingresos del centro con los contratos de alquiler vigentes. Después identificaría las parcelas que controla el propietario y calcularía cómo afectaría al flujo de efectivo un retraso de un año en una fase de la obra.",
      diligence: [
        "Comparar las rentas pactadas con los cobros reales, las fechas de vencimiento de los contratos y los gastos operativos.",
        "Identificar quién controla los accesos y el estacionamiento compartido, y quién debe aprobar cada fase.",
        "Calcular el costo de las obras y de mantener la propiedad antes de contar con los ingresos de un futuro inquilino.",
      ],
      contact: "Consultar sobre una propiedad de inversión",
      email: ownerInquiryEs,
    },
  },
  {
    id: "asia-mall",
    title: "Asia Mall",
    audience: "Tenants & operators",
    city: "Eden Prairie, MN",
    image: "/images/asia-mall-front-aerial.webp",
    imageAlt: "Asia Mall’s east entrance and the parking rows that lead to it, seen from above",
    imageCaption: "2023",
    landmarks: [
      {
        x: 46, y: 47,
        en: { label: "East entrance", note: "Start at the doors and follow the path to a proposed food counter. Where would someone first see the menu?" },
        es: { label: "Entrada este", note: "Recorrería el trayecto desde la puerta hasta el futuro mostrador. ¿Desde qué punto se vería el menú por primera vez?" },
      },
      {
        x: 27, y: 78,
        en: { label: "Parking rows", note: "Compare the walk from a close spot with the walk from the last open space at the dinner rush." },
        es: { label: "Estacionamiento", note: "Compararía el trayecto desde un lugar cercano con el que haría desde el último espacio libre a la hora de cenar." },
      },
      {
        x: 77, y: 55,
        en: { label: "Drive aisle", note: "On a busy day, where do pedestrians cross the flow of cars? I’d watch for delays near the entrance." },
        es: { label: "Vía de acceso", note: "¿Por dónde cruzan los peatones cuando hay mucho tráfico? Observaría si se producen demoras cerca de la entrada." },
      },
    ],
    earthView: "https://earth.google.com/web/@44.86286,-93.43259,270a,215d,35y,270h,62t,0r",
    takeaway: "A grocery anchor brings shoppers inside. For a restaurant, the more useful count is how many pass its counter at mealtimes.",
    context: "Investors converted the former Gander Mountain on Technology Drive into a destination for Asian groceries and dining. Marshall Nguyen was the project’s lead leasing agent at the time of its opening.",
    sources: [
      { href: "https://www.wyngroup.com/post/asia-mall-sets-november-debut-in-eden-prairie", en: "Opening coverage", es: "Artículo sobre la apertura" },
      { href: "https://www.exploreminnesota.com/profile/asia-mall/32666", en: "Explore Minnesota property profile", es: "Ficha de Explore Minnesota" },
    ],
    approach: "For a restaurant, I’d walk from the parking lot to the proposed counter during weekday lunch and weekend dinner. I’d count who passes the door, make the same walk to competing counters, and compare those counts with the orders needed to cover costs.",
    diligence: [
      "Check whether shoppers can see the storefront from the grocery and main entrance.",
      "Confirm permitted uses, kitchen exhaust, grease handling, and the delivery route.",
      "Compare base rent, shared expenses, and the tenant’s build-out cost over the lease term.",
    ],
    contact: "Discuss a space requirement",
    email: tenantInquiry,
    es: {
      audience: "Inquilinos y negocios",
      imageAlt: "Vista aérea de la entrada este de Asia Mall y de las filas de estacionamiento que llevan hasta ella",
      takeaway: "El supermercado atrae visitantes. Para un restaurante, lo que más importa es cuántos pasan frente al mostrador a la hora de comer.",
      context: "Un grupo de inversionistas convirtió la antigua tienda Gander Mountain de Technology Drive en un centro de restaurantes y productos asiáticos. Marshall Nguyen dirigió el arrendamiento de los locales cuando abrió el centro.",
      approach: "Para evaluar un restaurante, caminaría del estacionamiento al local a la hora del almuerzo entre semana y de la cena el fin de semana. Contaría cuántas personas pasan por el local y por los puestos de la competencia. Luego compararía esas cifras con la cantidad de pedidos que el negocio necesita para cubrir sus costos.",
      diligence: [
        "Comprobar si el local se ve desde el supermercado y desde la entrada principal.",
        "Confirmar los usos permitidos, la extracción de humos de la cocina, el manejo de grasas y el acceso para entregas.",
        "Comparar la renta base, los gastos compartidos y el costo de acondicionar el local durante el plazo del contrato.",
      ],
      contact: "Consultar sobre un local",
      email: tenantInquiryEs,
    },
  },
  {
    id: "asia-village",
    title: "Asia Village",
    audience: "Owners & operators",
    city: "Blaine, MN",
    image: "/images/asia-village-front-aerial.webp",
    imageAlt: "The Northtown Mall building that became Asia Village, with its front parking lot in the foreground",
    imageCaption: "Before opening · April 2025",
    landmarks: [
      {
        x: 45, y: 42,
        en: { label: "Former anchor store", note: "I’d compare grocery visits downstairs with the number of shoppers who continue upstairs for a meal." },
        es: { label: "Antigua tienda ancla", note: "Compararía las visitas al supermercado con la cantidad de clientes que suben a comer al segundo piso." },
      },
      {
        x: 64, y: 77,
        en: { label: "Front parking lot", note: "Before walking in, check whether a first-time visitor can tell there is a restaurant upstairs." },
        es: { label: "Estacionamiento frontal", note: "Antes de entrar, comprobaría si alguien que viene por primera vez puede identificar el restaurante del segundo piso." },
      },
      {
        x: 17, y: 33,
        en: { label: "Side approach", note: "Compare this approach with the view from the front lot. Where would a sign help people find the dining room?" },
        es: { label: "Acceso lateral", note: "Compararía esta vista con la del estacionamiento frontal. ¿Dónde ayudaría un letrero a encontrar el comedor?" },
      },
    ],
    earthView: "https://earth.google.com/web/@45.128090,-93.260068,277a,270d,35y,210h,62t,0r",
    takeaway: "How much of the grocery traffic reaches the dining room upstairs? I’d want to know before pricing a second-floor lease.",
    context: "Asia Village is open in the former Becker Furniture Outlet at Northtown Mall in Blaine. Its directory places 8 Mart on the first floor and Spice & Smoke BBQ & Hot Pot on the second.",
    sources: [
      { href: "https://www.blainemn.gov/3993/Asia-Village", en: "City project record", es: "Ficha municipal del proyecto" },
      { href: "https://www.asiavillagemn.com/", en: "Asia Village directory", es: "Directorio de Asia Village" },
    ],
    approach: "I’d visit at weekday lunch and weekend dinner. At each visit, I’d count who goes upstairs and who enters the restaurant, then compare those observations with the operator’s covers for the same hours.",
    diligence: [
      "Walk in from the mall and from the parking lot. From each entrance, note where a first-time visitor can see the upstairs dining options.",
      "Separate ordinary trading days from event days before estimating weekly sales.",
      "Compare projected sales with base rent, shared expenses, and the operator’s build-out costs.",
    ],
    contact: "Discuss a retail property",
    email: inquiryEmail("Twin Cities retail property inquiry"),
    es: {
      audience: "Propietarios y negocios",
      imageAlt: "El edificio de Northtown Mall que ahora alberga Asia Village, con el estacionamiento frente a la entrada",
      imageCaption: "Antes de la apertura · abril de 2025",
      takeaway: "¿Cuántos clientes del supermercado suben al comedor? Querría saberlo antes de fijar la renta de un local en el segundo piso.",
      context: "Asia Village ocupa la antigua tienda Becker Furniture Outlet en Northtown Mall, en Blaine. Su directorio ubica el supermercado 8 Mart en la planta baja y el restaurante Spice & Smoke BBQ & Hot Pot en el segundo piso.",
      approach: "Visitaría el centro a la hora del almuerzo entre semana y de la cena el fin de semana. Contaría cuántas personas suben y cuántas entran al restaurante. Compararía esas cifras con el número de comensales que atendió el restaurante en esas mismas horas.",
      diligence: [
        "Entrar desde el centro comercial y desde el estacionamiento. Anotar desde qué punto puede ver los restaurantes de arriba alguien que llega por primera vez.",
        "Distinguir los días normales de los días con eventos antes de estimar las ventas semanales.",
        "Comparar las ventas previstas con la renta base, los gastos compartidos y el costo de acondicionar el local.",
      ],
      contact: "Consultar sobre una propiedad comercial",
      email: inquiryEmail("Consulta sobre una propiedad comercial en las Ciudades Gemelas"),
    },
  },
];

function StudyMap({ study, lang }: { study: (typeof studies)[number]; lang: Language }) {
  const es = lang === "es";
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState(0);
  const title = (es ? "Mapa de " : "Site map for ") + study.title;
  const mapLabel = es ? "Mapa del sitio" : "Site map";
  return (
    <>
      <button type="button" className="study-map-open" aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}>
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" aria-hidden="true">
          <path d="m2 6 7-3 6 3 7-3v15l-7 3-6-3-7 3zM9 3v15m6-12v15" />
        </svg>
        {mapLabel}<span className="sr-only">{es ? " de " : " for "}{study.title}</span>
      </button>
      <dialog ref={dialog} className="study-map" aria-label={title} onClick={event => {
        if (event.target === dialog.current) dialog.current.close();
      }}>
        <div className="study-map-top">
          <div>
            <strong>{study.title}</strong>
            <p>{study.city} · {study.imageCaption}</p>
          </div>
          <button type="button" aria-label={es ? "Cerrar mapa" : "Close map"} onClick={() => dialog.current?.close()}>×</button>
        </div>
        <div className="study-map-layout">
          <div className="study-aerial" role="group" aria-label={title}>
            <img src={study.image} alt={study.imageAlt} loading="lazy" />
            {study.landmarks.map((point, index) => (
              <button type="button" className="study-pin" key={point.en.label}
                style={{ left: point.x + "%", top: point.y + "%" }}
                aria-pressed={selected === index} aria-label={point[lang].label}
                onClick={() => setSelected(index)}>
                <span>{index + 1}</span>
              </button>
            ))}
          </div>
          <div className="study-map-notes">
            <div role="group" aria-label={es ? "Puntos de interés" : "Points of interest"}>
              {study.landmarks.map((point, index) => (
                <button key={point.en.label} type="button" aria-pressed={selected === index} onClick={() => setSelected(index)}>
                  <span aria-hidden="true">{index + 1}</span>{point[lang].label}
                </button>
              ))}
            </div>
            <p aria-live="polite">{study.landmarks[selected][lang].note}</p>
            {study.id === "asia-mall" &&
              <a href="#asia-mall-walkthrough" onClick={() => dialog.current?.close()}>
                {es ? "Seguir el recorrido en 3D" : "Follow the route in 3D"} <span className="arrow down" aria-hidden="true" />
              </a>}
          </div>
        </div>
      </dialog>
    </>
  );
}

export default function PropertyStudies({ lang = "en" }: { lang?: Language }) {
  const spanish = lang === "es";
  const localizedStudies = spanish ? studies.map((study) => ({ ...study, ...study.es })) : studies;
  return (
    <div className="study-grid">
      {localizedStudies.map((study) => (
        <article className="study-card" key={study.id} id={study.id} aria-labelledby={`${study.id}-title`}>
          <div className="study-mast">
            <div className="study-heading">
              <h3 id={`${study.id}-title`}>{study.title}</h3>
              <p className="study-meta"><span>{study.audience}</span><span>{study.city}</span></p>
            </div>
            <figure className="study-image">
              <img src={study.image} alt={study.imageAlt} loading="lazy" />
              <figcaption>{study.imageCaption}</figcaption>
              {study.id === "asia-mall" &&
                <a className="study-walkthrough-link" href="#asia-mall-walkthrough">
                  {spanish ? "Recorrer el acceso en 3D" : "Explore site access in 3D"}
                  <span aria-hidden="true">↓</span>
                </a>}
              {study.id === "asia-village" &&
                <a className="study-walkthrough-link" href={spanish ? "/inside-the-deal/asia-village/index.html?lang=es" : "/inside-the-deal/asia-village/index.html"}>
                  {spanish ? "Ver Asia Village en 3D" : "Inside the Deal in 3D"}
                  <span aria-hidden="true">→</span>
                </a>}
            </figure>
          </div>
          <div className="study-body">
            <div className="study-map-links">
              <StudyMap study={study} lang={lang} />
              <a className="study-earth-link" href={study.earthView}>
                {spanish ? "Ver en Google Earth" : "View in Google Earth"}<span className="sr-only">, {study.title}</span>
                <span className="arrow northeast" aria-hidden="true" />
              </a>
            </div>
            <p className="study-takeaway">{study.takeaway}</p>
            <details className="study-details">
              <summary><span className="study-read">{spanish ? "Leer el estudio" : "Read property study"}</span><span className="study-close">{spanish ? "Cerrar el estudio" : "Close property study"}</span><span className="sr-only">{spanish ? " de " : " for "}{study.title}</span></summary>
              <div className="study-notes">
                <p className="study-date">{spanish ? "Análisis basado en fuentes públicas" : "Public-source analysis"} · <time dateTime="2026-12-08">{spanish ? "8 de diciembre de 2026" : "December 8, 2026"}</time></p>
                <h4>{spanish ? "Contexto de la propiedad" : "Property context"}</h4>
                <p>{study.context}{" "}{study.sources.map((source, index) => <span key={source.href}>{index > 0 && " · "}<a href={source.href}>{source[lang]}</a></span>)}</p>
                <h4>{spanish ? "Cómo la evaluaría" : "How I’d evaluate it"}</h4>
                <p>{study.approach}</p>
                <h4>{spanish ? "Qué revisaría" : "What I’d verify"}</h4>
                <ul>{study.diligence.map((item) => <li key={item}>{item}</li>)}</ul>
                <a href={`#${study.id}`}>{spanish ? "Enlace directo al estudio" : "Direct link to this study"}</a>
              </div>
            </details>
            <a className="study-contact" href={study.email}>{study.contact}</a>
          </div>
        </article>
      ))}
    </div>
  );
}

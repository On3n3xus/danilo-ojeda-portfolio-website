import type { Language } from "../language";

function VideoCaptions({ name, lang }: { name: string; lang: Language }) {
  return <>
    <track kind="captions" src={`/media/${name}.vtt`} srcLang="en" label="English" default={lang === "en"} />
    <track kind="captions" src={`/media/${name}.es.vtt`} srcLang="es" label="Español" default={lang === "es"} />
  </>;
}

export default function AIWork({ lang = "en" }: { lang?: Language }) {
  const es = lang === "es";
  return (
    <section className="ai-work" id="ai-work" aria-labelledby="ai-work-title">
      <div className="container">
        <h1 id="ai-work-title">{es ? "Mis proyectos de IA" : "My AI work"}</h1>
        <article className="ai-feature" aria-labelledby="wyn-ai-title">
          <div>
            <h2 id="wyn-ai-title">WYN Intelligence</h2>
            <p>{es ? "Diseñé e implementé procesos con inteligencia artificial para la plataforma interna de WYN Group. A partir de un anuncio, un agente puede preparar el borrador de un memorando de oferta y revisar los mensajes de seguimiento antes de enviarlos." : "I designed and built AI workflows for WYN Group’s internal brokerage platform. A broker can start with a listing, prepare an offering memorandum draft, and review proposed follow-up before it goes out."}</p>
          </div>
          <figure>
            <video controls playsInline preload="none" poster="/media/wyn-poster.jpg" width="2168" height="1080" aria-label={es ? "Demostración de WYN Intelligence" : "WYN Intelligence training walkthrough"} aria-describedby="wyn-demo-caption">
              <source src="/media/wyn-walkthrough.mp4" type="video/mp4" />
              <VideoCaptions name="wyn-walkthrough" lang={lang} />
            </video>
            <figcaption id="wyn-demo-caption">{es ? "Demostración de 18 segundos con datos ficticios de inmuebles." : "18-second training walkthrough using fictional property records."}</figcaption>
          </figure>
        </article>
        <div className="ai-other-projects">
          <article id="wyn-group-website">
            <h2>{es ? "Sitio web de WYN Group" : "WYN Group website"}</h2>
            <p>{es ? "El sitio público de WYN Group reúne su portafolio de propiedades comerciales, sus servicios inmobiliarios y sus listados." : "WYN Group’s public website brings together its commercial property portfolio, brokerage services, and listings."}</p>
            <a href="https://www.wyngroup.com/">{es ? "Visitar WYN Group" : "Visit WYN Group"}</a>
          </article>
          <article>
            <h2>Neurospark Marketing</h2>
            <p>{es ? "En Neurospark diseño agentes de IA para equipos de marketing. Creo procesos de investigación y atención de consultas que funcionan con las herramientas que el equipo ya usa." : "At Neurospark, I design AI agents for marketing teams. My work includes research and inquiry workflows that fit the tools a team already uses."}</p>
            <a href="https://neurosparkmarketing.com/">{es ? "Visitar Neurospark Marketing" : "Visit Neurospark Marketing"}</a>
          </article>
          <article>
            <h2>MicroCommit</h2>
            <p>{es ? "Creé una aplicación de hábitos para iOS para explorar cómo la IA puede ayudar a cumplir pequeños compromisos diarios. La aplicación reúne registros diarios, retos y seguimiento del progreso." : "I built an iOS habit app to explore AI coaching around small daily commitments. The app brings check-ins, challenges, and progress into one place."}</p>
            <details>
              <summary>{es ? "Ver la demostración para iOS" : "View the iOS walkthrough"}</summary>
              <video controls playsInline preload="none" width="1280" height="720" poster="/media/micro-poster.jpg" aria-label={es ? "Recorrido por las pantallas de MicroCommit para iOS" : "MicroCommit iOS screenshot walkthrough"} aria-describedby="micro-demo-caption">
                <source src="/media/microcommit-walkthrough.mp4" type="video/mp4" />
                <VideoCaptions name="microcommit-walkthrough" lang={lang} />
              </video>
              <p className="ai-media-note" id="micro-demo-caption">{es ? "Demostración de 21 segundos con capturas de pantalla de la versión para iOS." : "21-second walkthrough made from screenshots of the iOS build."}</p>
            </details>
          </article>
          <article id="miguel-closes">
            <h2>Miguel Closes</h2>
            <p>{es ? "Colaboré en el sitio web de Miguel Lopez, en inglés y español, para compradores y vendedores de vivienda en las Ciudades Gemelas. Los visitantes pueden estimar el pago mensual de una hipoteca o pedirle a Miguel una valoración de su casa." : "I worked on Miguel Lopez’s English and Spanish website for Twin Cities homebuyers and sellers. Visitors can estimate a monthly mortgage payment or ask Miguel to value their home."}</p>
            <a href="https://www.miguelcloses.com/">{es ? "Visitar Miguel Closes" : "Visit Miguel Closes"}</a>
          </article>
          <article id="cortez-landscaping">
            <h2>Cortez Landscaping</h2>
            <p>{es ? "Usé IA para mejorar las fotografías y resaltar los detalles de los trabajos de piedra y jardinería del equipo. Los propietarios pueden ver los proyectos terminados y pedir un presupuesto." : "I used AI-assisted photo enhancement to bring out details in the crew’s finished stonework and planting. Homeowners can browse the project gallery and request an estimate."}</p>
            <a href="https://www.cortezlandscapingmn.com/">{es ? "Visitar Cortez Landscaping" : "Visit Cortez Landscaping"}</a>
          </article>
        </div>
      </div>
    </section>
  );
}

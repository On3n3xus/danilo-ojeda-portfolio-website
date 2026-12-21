import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import type { Language } from "../language";
import "./ai-work.css";

const projects = [
  {
    id: "wyn-intelligence",
    headingId: "wyn-ai-title",
    captionId: "wyn-demo-caption",
    title: "WYN Intelligence",
    image: "/media/wyn-poster.jpg",
    video: "wyn-walkthrough",
    duration: "0:18",
    en: {
      detail: "I built AI workflows for WYN Group’s internal brokerage platform. A broker can turn a listing into a draft offering memorandum and review follow-up messages before sending them.",
      label: "WYN Intelligence training walkthrough",
      caption: "18-second training walkthrough using fictional property records.",
    },
    es: {
      detail: "Diseñé procesos de IA para la plataforma interna de WYN Group. A partir de un anuncio, un agente puede preparar el borrador de un memorando de oferta y revisar los mensajes de seguimiento antes de enviarlos.",
      label: "Demostración de WYN Intelligence",
      caption: "Demostración de 18 segundos con datos ficticios de inmuebles.",
    },
  },
  {
    id: "microcommit",
    captionId: "micro-demo-caption",
    title: "MicroCommit",
    image: "/media/micro-poster.jpg",
    video: "microcommit-walkthrough",
    duration: "0:21",
    en: {
      detail: "I built an iOS habit app to explore how AI coaching can help people keep small daily commitments. Users can check in, take on challenges and track their progress.",
      label: "MicroCommit iOS screenshot walkthrough",
      caption: "21-second walkthrough made from screenshots of the iOS build.",
    },
    es: {
      detail: "Creé una aplicación de hábitos para iOS para explorar cómo la IA puede ayudar a cumplir pequeños compromisos diarios. La aplicación reúne registros diarios, retos y seguimiento del progreso.",
      label: "Recorrido por las pantallas de MicroCommit para iOS",
      caption: "Demostración de 21 segundos con capturas de pantalla de la versión para iOS.",
    },
  },
  {
    id: "neurospark-marketing",
    title: "Neurospark Marketing",
    image: "/neurospark-live.jpg",
    url: "https://neurosparkmarketing.com/",
    en: { detail: "At Neurospark, I design AI agents for marketing teams. My work includes research and inquiry workflows that fit the tools a team already uses." },
    es: { detail: "En Neurospark diseño agentes de IA para equipos de marketing. Creo procesos de investigación y atención de consultas que funcionan con las herramientas que el equipo ya usa." },
  },
  {
    id: "wyn-group-website",
    title: "WYN Group",
    image: "/wyn-group-live.jpg",
    url: "https://www.wyngroup.com/",
    en: {
      heading: "WYN Group website",
      detail: "WYN Group’s public website brings together its commercial property portfolio, brokerage services, and listings.",
    },
    es: {
      heading: "Sitio web de WYN Group",
      detail: "El sitio público de WYN Group reúne su portafolio de propiedades comerciales, sus servicios inmobiliarios y sus listados.",
    },
  },
  {
    id: "miguel-closes",
    title: "Miguel Closes",
    image: "/miguel-closes-live.jpg",
    url: "https://www.miguelcloses.com/",
    en: { detail: "I worked on Miguel Lopez’s English and Spanish website for Twin Cities homebuyers and sellers. Visitors can estimate a monthly mortgage payment or ask Miguel to value their home." },
    es: { detail: "Colaboré en el sitio web de Miguel Lopez, en inglés y español, para compradores y vendedores de vivienda en las Ciudades Gemelas. Los visitantes pueden estimar el pago mensual de una hipoteca o pedirle a Miguel una valoración de su casa." },
  },
  {
    id: "cortez-landscaping",
    title: "Cortez Landscaping",
    image: "/cortez-landscaping-live.jpg",
    url: "https://www.cortezlandscapingmn.com/",
    en: { detail: "I used AI-assisted photo enhancement to bring out details in the crew’s finished stonework and planting. Homeowners can browse the project gallery and request an estimate." },
    es: { detail: "Usé IA para mejorar las fotografías y resaltar los detalles de los trabajos de piedra y jardinería del equipo. Los propietarios pueden ver los proyectos terminados y pedir un presupuesto." },
  },
];

type Project = (typeof projects)[number];

function ProjectSlide({ project, lang }: { project: Project; lang: Language }) {
  const es = lang === "es";
  const dialog = useRef<HTMLDialogElement>(null);
  const copy = project[lang];
  const capture = es ? "Captura del sitio de " : "Website preview for ";
  const headingId = project.headingId ?? project.id + "-title";
  return (
    <article className="ai-slide" id={project.id} aria-labelledby={headingId}>
      <div className="ai-description">
        <h2 id={headingId}>{copy.heading ?? project.title}</h2>
        <p>{copy.detail}</p>
        {project.url && <a href={project.url}>{es ? "Visitar" : "Visit"} {project.title}<span className="arrow northeast" aria-hidden="true" /></a>}
      </div>
      <figure>
        {project.video ? (
          <video controls playsInline preload="none" poster={project.image} aria-label={copy.label} aria-describedby={project.captionId}>
            <source src={"/media/" + project.video + ".mp4"} type="video/mp4" />
            <track kind="captions" src={"/media/" + project.video + ".vtt"} srcLang="en" label="English" default={!es} />
            <track kind="captions" src={"/media/" + project.video + ".es.vtt"} srcLang="es" label="Español" default={es} />
          </video>
        ) : (
          <>
            <button type="button" className="ai-capture" aria-label={(es ? "Ampliar captura de " : "Enlarge preview of ") + project.title}
              onClick={() => dialog.current?.showModal()}>
              <img src={project.image} alt={capture + project.title} loading="lazy" draggable="false" />
              <span aria-hidden="true">⤢</span>
            </button>
            <dialog ref={dialog} aria-label={capture + project.title} onClick={event => {
              if (event.target === dialog.current) dialog.current.close();
            }}>
              <div className="ai-dialog-bar">
                {project.title}
                <button type="button" onClick={() => dialog.current?.close()}>{es ? "Cerrar" : "Close"} ×</button>
              </div>
              <img src={project.image} alt={capture + project.title} loading="lazy" />
            </dialog>
          </>
        )}
        <figcaption id={project.captionId}>{copy.caption ?? (es ? "Captura del sitio web" : "Website screenshot")}</figcaption>
      </figure>
    </article>
  );
}

export default function AIWork({ lang = "en" }: { lang?: Language }) {
  const es = lang === "es";
  const [active, setActive] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const stageWidth = useRef(0);
  const drag = useRef<{ start: number; index: number } | null>(null);

  useEffect(() => {
    const rail = strip.current;
    const stage = track.current;
    if (!stage || !rail) return;
    const thumbnail = rail.querySelectorAll("button")[active];
    const centerThumbnail = () => {
      if (!thumbnail) return;
      rail.scrollTo({ left: thumbnail.offsetLeft + (thumbnail.offsetWidth - rail.clientWidth) / 2 });
    };
    centerThumbnail();
    for (const video of stage.querySelectorAll("video")) {
      if (video.closest("article")?.id !== projects[active].id) video.pause();
    }
    // A rotation can leave the old scroll offset several slides away.
    stageWidth.current = stage.clientWidth;
    const resize = () => {
      if (stage.clientWidth === stageWidth.current) return;
      stageWidth.current = stage.clientWidth;
      stage.scrollTo({ left: active * stageWidth.current, behavior: "instant" });
      centerThumbnail();
    };
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, [active]);

  function select(index: number) {
    const next = (index + projects.length) % projects.length;
    const stage = track.current;
    if (stage) stage.scrollTo({ left: next * stage.clientWidth, behavior: Math.abs(next - active) > 1 ? "instant" : "auto" });
  }

  function navigate(event: KeyboardEvent) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const step = event.key === "ArrowRight" ? 1 : -1;
    const choices = strip.current?.querySelectorAll("button");
    const focused = Array.from(choices ?? []).findIndex(choice => choice === event.target);
    const index = focused >= 0 ? focused : active;
    const next = (index + step + projects.length) % projects.length;
    select(next);
    if (focused >= 0) choices?.[next].focus({ preventScroll: true });
  }

  // The browser handles touch scrolling. Desktop visitors can drag the filmstrip.
  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    drag.current = { start: event.clientX, index: active };
  }

  function moveDrag(event: PointerEvent<HTMLDivElement>) {
    if (!drag.current || !event.buttons) return;
    const delta = drag.current.start - event.clientX;
    if (Math.abs(delta) < 8) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    const width = event.currentTarget.firstElementChild!.clientWidth;
    const index = drag.current.index + Math.sign(delta) * Math.ceil(Math.abs(delta) / width);
    select(Math.min(projects.length - 1, Math.max(0, index)));
  }

  return (
    <section className="ai-work" id="ai-work" aria-labelledby="ai-work-title">
      <div className="container">
        <div className="ai-gallery-header">
          <h1 id="ai-work-title">{es ? "Mis proyectos de IA" : "My AI work"}</h1>
          <div className="ai-controls" onKeyDown={navigate} role="group" aria-label={es ? "Navegar entre proyectos" : "Browse projects"}>
            <span aria-live="polite" aria-atomic="true"><span className="sr-only">{projects[active].title} </span>{active + 1} / {projects.length}</span>
            <button type="button" aria-label={es ? "Proyecto anterior" : "Previous project"} onClick={() => select(active - 1)}>
              <span className="arrow" aria-hidden="true" />
            </button>
            <button type="button" aria-label={es ? "Proyecto siguiente" : "Next project"} onClick={() => select(active + 1)}>
              <span className="arrow" aria-hidden="true" />
            </button>
          </div>
        </div>
        <div className="ai-stage" ref={track} onScroll={({ currentTarget }) => {
          if (currentTarget.clientWidth !== stageWidth.current) return;
          const index = Math.round(currentTarget.scrollLeft / currentTarget.clientWidth);
          if (index >= 0 && index < projects.length) setActive(index);
        }}>
          {projects.map(project => <ProjectSlide key={project.id} project={project} lang={lang} />)}
        </div>
        <div className="ai-strip" role="group" aria-label={es ? "Elegir proyecto" : "Choose a project"} ref={strip}
          onKeyDown={navigate} onPointerDown={startDrag} onPointerMove={moveDrag}
          onPointerUp={() => { drag.current = null; }} onPointerCancel={() => { drag.current = null; }}>
          {projects.map((project, index) => (
            <button type="button" key={project.id} aria-pressed={active === index} aria-controls={project.id} onClick={() => select(index)}>
              <span className="ai-frame">
                <img src={project.image} alt="" draggable="false" />
                {project.video && <span aria-hidden="true">▶ {project.duration}</span>}
              </span>
              {project.title}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

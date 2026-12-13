import { useRef, useState, type CSSProperties, type PointerEvent } from "react";
import "./asia-mall-walkthrough.css";

const viewOptions = ["model", "illustration", "overhead"] as const;
type View = (typeof viewOptions)[number];
const cameraHome = { yaw: -18, pitch: 52, zoom: 100, x: 0, y: 0 };
type Camera = typeof cameraHome;
const aerial = "/images/asia-mall-study.webp";
const stops = [
  {
    x: 85.3, y: 86, illustrationX: 83, illustrationY: 66,
    camera: { yaw: -8, pitch: 42, zoom: 150, x: -37, y: -20 },
  },
  {
    x: 62, y: 64, illustrationX: 60, illustrationY: 52,
    camera: { yaw: -3, pitch: 39, zoom: 150, x: -18, y: -8 },
  },
  {
    x: 44, y: 45, illustrationX: 48, illustrationY: 38,
    camera: { yaw: 10, pitch: 47, zoom: 125, x: 2, y: 8 },
  },
];
const routePoints = stops.map(({ x, y }) => `${x * 10},${y * 6.25}`).join(" ");
const directions = [
  { glyph: "←", x: -12, y: 0 }, { glyph: "→", x: 12, y: 0 },
  { glyph: "↑", x: 0, y: -12 }, { glyph: "↓", x: 0, y: 12 },
];

const copy = {
  en: {
    title: "Asia Mall site access", views: "Site view", controls: "3D model controls",
    stopsLabel: "Walking stops", rotateLeft: "Rotate left", rotateRight: "Rotate right",
    zoomIn: "Zoom in", zoomOut: "Zoom out", zoomLevel: "Zoom level", pan: "Pan", reset: "Reset view",
    directions: ["Move model left", "Move model right", "Move model up", "Move model down"],
    routeSummary: "From Technology Drive, the driveway leads to the east parking lot. The walking route continues to the mall entrance beneath the timber gable.",
    plan: "Site plan", photo: "Entrance photo",
    model: {
      title: "3D site model", source: "Illustrative 3D model",
      caption: "Select a stop to focus the view. Drag to rotate or use + to zoom in. Select Pan to move the model by dragging or using the arrows. The model and stop locations are approximate.",
      alt: "Rotatable scale model of Asia Mall on a historical aerial",
    },
    illustration: {
      title: "Illustration", source: "Nano Banana Pro illustration",
      caption: "AI-generated illustration with approximate stop locations. Select Overhead to see the 2023 aerial.",
      alt: "Illustrated scale model showing Asia Mall and the approach from its parking lot",
    },
    overhead: {
      title: "Overhead", source: "2023 aerial",
      caption: "This aerial predates the 2024 parking expansion proposal. Confirm the walking route on site.",
      alt: "2023 aerial of Asia Mall and its east parking lot",
    },
    stops: [
      { label: "Driveway", name: "Technology Drive driveway", note: "The driveway connects Technology Drive to the parking rows east of the building." },
      { label: "Parking", name: "Surface parking", note: "Start in this row on a site visit. Check when the entrance sign first comes into view." },
      { label: "Entrance", name: "Mall entrance", note: "Look for the red Asia Mall sign on the timber gable. From the doors, trace the remaining walk to the tenant’s counter." },
    ],
  },
  es: {
    title: "Acceso a Asia Mall", views: "Vistas del inmueble", controls: "Controles del modelo 3D",
    stopsLabel: "Puntos del recorrido", rotateLeft: "Girar a la izquierda", rotateRight: "Girar a la derecha",
    zoomIn: "Acercar", zoomOut: "Alejar", zoomLevel: "Nivel de zoom", pan: "Desplazar", reset: "Restablecer vista",
    directions: ["Mover el modelo a la izquierda", "Mover el modelo a la derecha", "Mover el modelo hacia arriba", "Mover el modelo hacia abajo"],
    routeSummary: "Desde Technology Drive, el acceso vehicular lleva al estacionamiento este. El recorrido a pie continúa hasta la entrada del centro comercial, bajo el frontón de madera.",
    plan: "Plano del predio", photo: "Foto de la entrada",
    model: {
      title: "Modelo 3D", source: "Modelo 3D ilustrativo",
      caption: "Selecciona un punto para enfocar la vista. Arrastra para girar o usa + para acercar. Selecciona Desplazar para mover el modelo al arrastrar o con las flechas. El modelo y los puntos del recorrido son aproximados.",
      alt: "Modelo giratorio de Asia Mall a escala sobre una fotografía aérea histórica",
    },
    illustration: {
      title: "Ilustración", source: "Ilustración de Nano Banana Pro",
      caption: "Ilustración generada con IA. Los puntos del recorrido son aproximados. Selecciona Vista aérea para ver la fotografía de 2023.",
      alt: "Ilustración a escala de Asia Mall y del recorrido desde el estacionamiento",
    },
    overhead: {
      title: "Vista aérea", source: "Fotografía aérea de 2023",
      caption: "Esta imagen es anterior a la propuesta de ampliación del estacionamiento de 2024. Confirma el recorrido a pie durante tu visita.",
      alt: "Fotografía aérea de 2023 de Asia Mall y del estacionamiento al este del edificio",
    },
    stops: [
      { label: "Acceso vehicular", name: "Acceso desde Technology Drive", note: "El acceso vehicular conecta Technology Drive con las filas de estacionamiento al este del edificio." },
      { label: "Estacionamiento", name: "Estacionamiento al aire libre", note: "Durante tu visita, empieza en esta fila. Fíjate desde qué punto se alcanza a ver el letrero de la entrada." },
      { label: "Entrada", name: "Entrada al centro comercial", note: "Busca el letrero rojo de Asia Mall en el frontón de madera. Desde las puertas, sigue el recorrido hasta el mostrador del local." },
    ],
  },
};

function boundedCamera(camera: Camera): Camera {
  const limit = (camera.zoom - 100) * 0.55 + 10;
  return {
    ...camera,
    x: Math.max(-limit, Math.min(limit, camera.x)),
    y: Math.max(-limit, Math.min(limit, camera.y)),
    pitch: Math.max(28, Math.min(60, camera.pitch)),
  };
}

// Take the shortest turn, even after the visitor has rotated the model several times.
function frameCamera(current: Camera, target: Camera): Camera {
  const turns = Math.round((current.yaw - target.yaw) / 360);
  return { ...target, yaw: target.yaw + turns * 360 };
}

function Building({ section }: { section: "main" | "north" | "entry" }) {
  return <div className={`walk-building walk-building-${section}`} aria-hidden="true">
    <span className="walk-roof">{section === "main" && <><i /><i /><i /></>}</span>
    {["front", "back", "east", "west"].map(side => <span className={`walk-face walk-face-${side}`} key={side} />)}
  </div>;
}

export default function AsiaMallWalkthrough({ lang }: { lang: keyof typeof copy }) {
  const t = copy[lang];
  const [view, setView] = useState<View>("model");
  const [selected, setSelected] = useState(0);
  const [camera, setCamera] = useState(cameraHome);
  const [panning, setPanning] = useState(false);
  const [dragging, setDragging] = useState(false);
  const plane = useRef<HTMLDivElement>(null);
  const drag = useRef<{ id: number; clientX: number; clientY: number; camera: Camera; panning: boolean } | null>(null);

  function selectStop(index: number) {
    setSelected(index);
    // After a flat-view selection, return to an overview with the whole route visible.
    const target = view === "model" ? stops[index].camera : cameraHome;
    setCamera(current => frameCamera(current, target));
  }

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0 || (event.target as Element).closest("button")) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = { id: event.pointerId, clientX: event.clientX, clientY: event.clientY, camera, panning };
    setDragging(true);
  }

  function moveDrag(event: PointerEvent<HTMLDivElement>) {
    const start = drag.current;
    if (start?.id !== event.pointerId || !plane.current) return;
    const dx = event.clientX - start.clientX;
    const dy = event.clientY - start.clientY;
    const moved = start.panning
      ? { x: start.camera.x + dx * 100 / plane.current.offsetWidth, y: start.camera.y + dy * 100 / plane.current.offsetHeight }
      : { yaw: start.camera.yaw + dx * 0.4, pitch: start.camera.pitch - dy * 0.22 };
    setCamera(boundedCamera({ ...start.camera, ...moved }));
  }

  function endDrag(event: PointerEvent<HTMLDivElement>) {
    if (drag.current?.id !== event.pointerId) return;
    drag.current = null;
    setDragging(false);
  }

  const cameraStyle = {
    "--yaw": `${camera.yaw}deg`, "--pitch": `${camera.pitch}deg`, "--zoom": camera.zoom / 100,
    "--pan-x": `${camera.x}%`, "--pan-y": `${camera.y}%`,
  } as CSSProperties;

  const pins = stops.map((position, i) => {
    const stop = t.stops[i];
    const x = view === "illustration" ? position.illustrationX : position.x;
    const y = view === "illustration" ? position.illustrationY : position.y;
    return <button key={i} type="button" className="walk-pin" style={{ left: `${x}%`, top: `${y}%` }}
      aria-label={stop.name} aria-pressed={selected === i} onClick={() => selectStop(i)}>
      <span aria-hidden="true">{i + 1}</span>
      {selected === i && <small aria-hidden="true">{stop.label}</small>}
    </button>;
  });
  const route = <svg className="walk-route" viewBox="0 0 1000 625" aria-hidden="true"><polyline points={routePoints} /></svg>;

  return <section className="walkthrough" id="asia-mall-walkthrough" aria-labelledby="walkthrough-title">
    <div className="container">
      <div className="section-intro">
        <h2 id="walkthrough-title">{t.title}</h2>
        <p>12160 Technology Drive, Eden Prairie</p>
      </div>
      <div className="walk-layout">
        <div className="walk-map">
          <div className="walk-view-bar">
            <p>{t[view].source}</p>
            <div className="walk-view-buttons" role="group" aria-label={t.views}>
              {viewOptions.map(option => <button key={option} type="button" aria-pressed={view === option}
                onClick={() => setView(option)}>{t[option].title}</button>)}
            </div>
          </div>
          <div className="walk-stage">
            {view === "model" ? <div className="walk-model" data-panning={panning} data-dragging={dragging}
              role="group" aria-label={t.model.alt} onPointerDown={startDrag} onPointerMove={moveDrag}
              onPointerUp={endDrag} onPointerCancel={endDrag} onLostPointerCapture={endDrag}>
              <div className="walk-plane" ref={plane} style={cameraStyle}>
                {["front", "back", "left", "right"].map(side => <span aria-hidden="true" key={side} className={`walk-edge walk-edge-${side}`} />)}
                <div className="walk-terrain">
                  <img className="walk-ground" src={aerial} alt="" loading="lazy" draggable="false" />
                  {route}
                </div>
                <Building section="main" /><Building section="north" /><Building section="entry" />
              </div>
              <div className="walk-markers" style={cameraStyle}>{pins}</div>
            </div> : <div className={`walk-flat walk-${view}`}>
              <img src={view === "overhead" ? aerial : "/images/asia-mall-illustration.webp"} alt={t[view].alt} />
              {view === "overhead" && route}{pins}
            </div>}
          </div>
          {view === "model" && <div className="walk-controls" role="group" aria-label={t.controls}>
            <div className="walk-control-row">
              <button type="button" onClick={() => setCamera(c => ({ ...c, yaw: c.yaw - 22 }))}>{t.rotateLeft}</button>
              <button type="button" onClick={() => setCamera(c => ({ ...c, yaw: c.yaw + 22 }))}>{t.rotateRight}</button>
              <div className="walk-zoom">
                <button type="button" aria-label={t.zoomOut} disabled={camera.zoom <= 100}
                  onClick={() => setCamera(c => boundedCamera({ ...c, zoom: Math.max(100, c.zoom - 25) }))}>−</button>
                <output aria-label={t.zoomLevel}>{camera.zoom}%</output>
                <button type="button" aria-label={t.zoomIn} disabled={camera.zoom >= 200}
                  onClick={() => setCamera(c => boundedCamera({ ...c, zoom: Math.min(200, c.zoom + 25) }))}>+</button>
              </div>
              <button type="button" aria-pressed={panning} onClick={() => setPanning(!panning)}>{t.pan}</button>
              <button type="button" onClick={() => { setCamera(c => frameCamera(c, cameraHome)); setPanning(false); }}>{t.reset}</button>
            </div>
            {panning && <div className="walk-arrow-buttons">
              {directions.map(({ glyph, x, y }, i) => <button type="button" key={glyph} aria-label={t.directions[i]}
                onClick={() => setCamera(c => boundedCamera({ ...c, x: c.x + x, y: c.y + y }))}>{glyph}</button>)}
            </div>}
          </div>}
          <p className="walk-caption">{t[view].caption}</p>
        </div>
        <div className="walk-guide">
          <p className="walk-route-summary">{t.routeSummary}</p>
          <div role="group" aria-label={t.stopsLabel} className="walk-stops">
            {t.stops.map((stop, i) => <button type="button" key={i} aria-pressed={selected === i} onClick={() => selectStop(i)}>
              <span aria-hidden="true">{i + 1}</span>{stop.name}
            </button>)}
          </div>
          <p className="walk-note" aria-live="polite">{t.stops[selected].note}</p>
          <div className="walk-sources">
            <a href="https://rpbcwd.specialdistrict.org/files/51587940a/6f_2024-003_AsianMarketParking_20240422_packet.pdf#page=14">{t.plan}</a>
            <a href="https://resources.finalsite.net/images/v1783359801/edenprorg/dohcdu8dqzjywsbyusru/Peoplefest_2026.pdf#page=15">{t.photo}</a>
          </div>
        </div>
      </div>
    </div>
  </section>;
}

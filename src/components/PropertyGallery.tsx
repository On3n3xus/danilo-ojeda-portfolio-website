import { useRef, useState, type KeyboardEvent } from "react";
import type { PropertyMedia } from "../data/brokerageOpportunities";
import type { Language } from "../language";
import "./property-gallery.css";

type Photo = PropertyMedia["photos"][number];

function PropertyPhoto({ photo, lang }: { photo: Photo; lang: Language }) {
  const [missing, setMissing] = useState(false);
  if (missing) return <span className="photo-missing">{lang === "es" ? "Foto no disponible" : "Photo unavailable"}</span>;
  return <img src={photo.src} alt={photo[lang]} width={photo.width} height={photo.height} loading="lazy" onError={() => setMissing(true)} />;
}

export default function PropertyGallery({ photos, title, lang }: {
  photos: Photo[]; title: string; lang: Language;
}) {
  const es = lang === "es";
  const [index, setIndex] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const label = (es ? "Fotos de " : "Photos of ") + title;

  function move(step: number) {
    const next = (index + step + photos.length) % photos.length;
    const strip = track.current;
    if (strip) strip.scrollTo({
      left: next * strip.clientWidth,
      behavior: dialog.current?.open || Math.abs(next - index) > 1 ? "instant" : "auto",
    });
    if (dialog.current?.open) setIndex(next);
  }

  function onKey(event: KeyboardEvent) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    move(event.key === "ArrowRight" ? 1 : -1);
  }

  const controls = (
    <div className="gallery-controls">
      <span aria-live="polite" aria-atomic="true">
        <b>{index + 1} / {photos.length}</b> {photos[index][lang]}
      </span>
      <button type="button" onClick={() => move(-1)} aria-label={es ? "Foto anterior" : "Previous photo"}>
        <span className="arrow" aria-hidden="true" />
      </button>
      <button type="button" onClick={() => move(1)} aria-label={es ? "Foto siguiente" : "Next photo"}>
        <span className="arrow" aria-hidden="true" />
      </button>
    </div>
  );

  return (
    <div className="property-gallery" role="group" aria-label={label} onKeyDown={onKey}>
      <div className="gallery-track" ref={track} tabIndex={-1} onScroll={({ currentTarget }) => {
        const slide = Math.round(currentTarget.scrollLeft / currentTarget.clientWidth);
        if (slide >= 0 && slide < photos.length) setIndex(slide);
      }}>
        {photos.map(photo => <PropertyPhoto key={photo.src} photo={photo} lang={lang} />)}
      </div>
      <button type="button" className="gallery-expand" aria-label={es ? "Ampliar foto" : "Enlarge photo"}
        onClick={() => dialog.current?.showModal()}>
        <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
          <path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6" />
        </svg>
      </button>
      {controls}
      <dialog ref={dialog} aria-label={label} onClick={event => {
        if (event.target === dialog.current) dialog.current.close();
      }}>
        <div className="gallery-full">
          <button className="gallery-close" type="button" aria-label={es ? "Cerrar fotos" : "Close photos"}
            onClick={() => dialog.current?.close()}>×</button>
          <PropertyPhoto key={photos[index].src} photo={photos[index]} lang={lang} />
          {controls}
        </div>
      </dialog>
    </div>
  );
}

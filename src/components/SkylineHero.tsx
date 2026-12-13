import { useEffect, useRef, useState } from "react";
import type { Language } from "../language";
import "./skyline-hero.css";

const maxShiftPx = 14;

export default function SkylineHero({ lang }: { lang: Language }) {
  const figureRef = useRef<HTMLElement>(null);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState<boolean | null>(null);
  const action = lang === "es"
    ? (paused ? "Reanudar giro de la torre" : "Pausar giro de la torre")
    : (paused ? "Resume tower rotation" : "Pause tower rotation");

  useEffect(() => {
    const figure = figureRef.current;
    if (!figure) return;
    let onScreen = false;
    const syncVisibility = () => setInView(onScreen && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      syncVisibility();
    });
    observer.observe(figure);
    document.addEventListener("visibilitychange", syncVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", syncVisibility);
    };
  }, []);

  useEffect(() => {
    const figure = figureRef.current;
    const hero = figure?.parentElement;
    if (!figure || !hero) return;

    const motion = matchMedia("(min-width: 651px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");

    const centerPhoto = () => figure.style.removeProperty("--skyline-shift");
    const movePhoto = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const bounds = hero.getBoundingClientRect();
      const relativeX = 2 * (event.clientX - bounds.left) / bounds.width - 1;
      const shift = Math.min(1, Math.max(-1, relativeX)) * maxShiftPx;
      figure.style.setProperty("--skyline-shift", `${shift.toFixed(2)}px`);
    };
    const syncPointerEvents = () => {
      centerPhoto();
      if (motion.matches) {
        hero.addEventListener("pointermove", movePhoto, { passive: true });
      } else {
        hero.removeEventListener("pointermove", movePhoto);
      }
    };

    syncPointerEvents();
    motion.addEventListener("change", syncPointerEvents);
    hero.addEventListener("pointerleave", centerPhoto);
    return () => {
      motion.removeEventListener("change", syncPointerEvents);
      hero.removeEventListener("pointermove", movePhoto);
      hero.removeEventListener("pointerleave", centerPhoto);
      centerPhoto();
    };
  }, []);

  return (
    <>
      <figure ref={figureRef} className="hero-photo skyline-photo" aria-hidden="true">
        <picture>
          <source media="(max-width: 650px)" srcSet="/images/riverfront-hero-mobile.webp" />
          <img src="/images/riverfront-hero.webp" alt="" />
        </picture>
        <div className="tower-view" data-spinning={inView && !paused}>
          <div className="tower-model">
            {["crown", "upper", "middle", "base"].map(tier => (
              <div key={tier} className={`tower-tier tower-${tier}`}>
                <span /><span /><span /><span />
              </div>
            ))}
          </div>
        </div>
      </figure>
      {inView !== null && (
        <button type="button" className="tower-toggle" onClick={() => setPaused(value => !value)}
          aria-label={action} title={action}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d={paused ? "M7 4v16l12-8z" : "M6 5h4v14H6zM14 5h4v14h-4z"} />
          </svg>
        </button>
      )}
    </>
  );
}

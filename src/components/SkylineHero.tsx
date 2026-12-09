import { useEffect, useRef } from "react";
import "./skyline-hero.css";

const maxShiftPx = 14;

export default function SkylineHero() {
  const figureRef = useRef<HTMLElement>(null);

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
    <figure ref={figureRef} className="hero-photo skyline-photo" aria-hidden="true">
      <picture>
        <source media="(max-width: 650px)" srcSet="/images/riverfront-hero-mobile.webp" />
        <img src="/images/riverfront-hero.webp" alt="" />
      </picture>
    </figure>
  );
}

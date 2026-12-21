import { useEffect, useRef, useState } from "react";
import { pageHref, type Language } from "../language";
import { getCurrentDeals } from "../data/brokerageOpportunities";
import "./skyline-hero.css";

const copy = {
  en: {
    market: "Twin Cities commercial real estate",
    intro: "I help investors and business owners buy, sell and lease commercial space in Minneapolis and Saint Paul.",
    listings: "View listings",
    owner: "Discuss my property",
    studies: "Explore property studies",
    next: "Next featured property",
    featured: "Featured WYN properties",
    rush: "For lease · Maple Grove",
    restaurant: "For sale · Minneapolis",
  },
  es: {
    market: "Inmuebles comerciales en Minnesota",
    intro: "Ayudo a inversionistas y empresarios a comprar, vender y alquilar locales comerciales en Minneapolis y Saint Paul.",
    listings: "Ver propiedades",
    owner: "Mi propiedad",
    studies: "Estudios de propiedades",
    next: "Siguiente propiedad destacada",
    featured: "Propiedades destacadas de WYN",
    rush: "En alquiler · Maple Grove",
    restaurant: "En venta · Minneapolis",
  },
};

const clamp = (x: number) => Math.min(1, Math.max(0, x));
function blend(x: number) {
  const t = clamp(x);
  return t * t * (3 - 2 * t);
}

// The prerendered page can finish loading a photo before React attaches.
function checkPhoto(image: HTMLImageElement | null) {
  if (!image) return;
  const hide = () => { image.hidden = true; };
  if (image.complete) {
    if (!image.naturalWidth) hide();
    return;
  }
  image.addEventListener("error", hide, { once: true });
  return () => image.removeEventListener("error", hide);
}

// The opening runs once. As soon as the visitor scrolls, the same camera
// tracks the visible portion of the cover without pinning the page.
function downtownCamera(scene: HTMLElement) {
  const video = scene.querySelector<HTMLVideoElement>(".downtown-camera")!;
  const deadline = performance.now() + 2500;
  let clip = "";
  let ready = false;
  let position = 0;
  let canIntroduce = true;
  let animation = 0;
  let started = 0;
  let playing = false;

  function paint(push: number, street: number) {
    scene.style.setProperty("--push", String(push));
    scene.style.setProperty("--street", String(street));
  }

  function stop() {
    canIntroduce = false;
    cancelAnimationFrame(animation);
    animation = 0;
    if (!video.paused) video.pause();
  }

  function scrub() {
    if (!ready || animation || document.hidden || position >= 1) return;
    const fraction = clamp((position - .21) / .55);
    const target = fraction * (video.duration - 1 / 60);
    // Keep the most recent scroll target while a previous frame decodes.
    if (!video.seeking && Math.abs(video.currentTime - target) > .015) {
      video.currentTime = target;
    }
    paint(blend(position / .29), blend((position - .15) / .12));
  }

  function arrive(now: number) {
    const elapsed = now - started;
    if (elapsed >= 4450) {
      stop();
      paint(0, 0);
      return;
    }
    if (!playing && elapsed >= 920) {
      playing = true;
      video.play().catch(() => {
        if (animation) { stop(); scrub(); }
      });
    }
    const push = elapsed < 2200 ? blend((elapsed - 400) / 920) : 0;
    const street = blend((elapsed - 920) / 360) * (1 - blend((elapsed - 3730) / 720));
    paint(push, street);
    animation = requestAnimationFrame(arrive);
  }

  function start() {
    if (!ready || document.hidden || animation) return;
    video.currentTime = 0;
    playing = false;
    started = performance.now();
    animation = requestAnimationFrame(arrive);
  }
  function loaded() {
    ready = Number.isFinite(video.duration) && video.duration > 0;
    if (canIntroduce && performance.now() < deadline) start();
    else scrub();
  }
  function reset() {
    position = 0;
    stop();
    paint(0, 0);
  }
  function failed() {
    ready = false;
    reset();
  }
  video.addEventListener("loadeddata", loaded);
  video.addEventListener("seeked", scrub);
  video.addEventListener("error", failed);

  return {
    update(progress: number, enabled: boolean) {
      if (!enabled || progress >= 1) {
        if (canIntroduce || animation || position) reset();
        return;
      }
      if (progress > 0 && (canIntroduce || animation)) stop();
      const source = window.innerHeight > window.innerWidth ? "tall" : "wide";
      if (clip !== source) {
        if (clip) reset();
        clip = source;
        ready = false;
        video.muted = true;
        video.src = "/media/avenue-" + source + ".mp4";
      }
      position = progress;
      scrub();
    },
    reset,
    dispose() {
      stop();
      video.removeEventListener("loadeddata", loaded);
      video.removeEventListener("seeked", scrub);
      video.removeEventListener("error", failed);
      video.removeAttribute("src");
      video.load();
    },
  };
}

function useSkyline() {
  const section = useRef<HTMLElement>(null);
  useEffect(() => {
    const root = section.current;
    if (!root) return;
    const masthead = document.querySelector<HTMLElement>(".masthead");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const camera = downtownCamera(root);
    let frame = 0;

    function update() {
      frame = 0;
      if (!root) return;
      const bounds = root.getBoundingClientRect();
      const cover = bounds.bottom > (masthead?.offsetHeight ?? 0);
      if (root.dataset.cover !== String(cover)) root.dataset.cover = String(cover);
      camera.update(clamp(-bounds.top / bounds.height), cover && !reduced.matches && !document.hidden);
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    const onVisibility = () => { if (document.hidden) camera.reset(); else schedule(); };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    document.addEventListener("visibilitychange", onVisibility);
    reduced.addEventListener("change", schedule);
    return () => {
      camera.dispose();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      document.removeEventListener("visibilitychange", onVisibility);
      reduced.removeEventListener("change", schedule);
    };
  }, []);
  return section;
}

// Hero 43's glass carousel uses WYN listings in place of testimonial quotes.
function FeaturedProperties({ lang }: { lang: Language }) {
  const t = copy[lang];
  const [index, setIndex] = useState(0);
  const deals = getCurrentDeals(lang);
  const features = [
    { id: "village-at-rush-creek", label: t.rush, photo: "/images/rush-creek/008.webp" },
    { id: "gyu-kaku", label: t.restaurant, photo: "/images/gyu-kaku/exterior-night.webp" },
  ].flatMap(item => {
    const listing = deals.find(deal => (deal.property?.id ?? deal.id) === item.id);
    return listing ? [{ ...item, title: listing.title }] : [];
  });
  const current = features[index];
  if (!current) return null;
  return (
    <div className="skyline-feature" role="group" aria-label={t.featured}>
      <a href={pageHref("/opportunities", lang) + "#" + current.id} aria-live="polite" aria-atomic="true">
        <img key={current.id} ref={checkPhoto} src={current.photo} width="104" height="78" alt="" />
        <span><small>{current.label}</small>{current.title}</span>
      </a>
      {features.length > 1 && (
        <button type="button" aria-label={t.next} onClick={() => setIndex((index + 1) % features.length)}>
          <span className="arrow" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

export default function SkylineHero({ lang }: { lang: Language }) {
  const section = useSkyline();
  const t = copy[lang];
  return (
    <section className="city-story" ref={section} aria-labelledby="home-title">
      <div className="story-view" aria-hidden="true">
        <picture>
          <source media="(max-width: 650px) and (orientation: portrait)" srcSet="/images/twin-cities-hero-mobile.webp" />
          <img ref={checkPhoto} className="story-photo" src="/images/twin-cities-hero.webp" alt="" fetchPriority="high" />
        </picture>
        <video className="downtown-camera" muted playsInline preload="auto" tabIndex={-1} />
      </div>
      <div className="container skyline-layout">
        <div className="skyline-copy">
          <p className="skyline-market">{t.market}</p>
          <h1 id="home-title">Danilo Ojeda<span className="sr-only"> | {t.market}</span></h1>
          <p className="skyline-intro">{t.intro}</p>
          <div className="cover-actions">
            <a href={pageHref("/opportunities", lang)}>{t.listings} <span className="arrow northeast" aria-hidden="true" /></a>
            <a href="#owner-contact">{t.owner}</a>
          </div>
        </div>
        <div className="skyline-foot">
          <a className="skyline-studies" href="#work">{t.studies} <span className="arrow down" aria-hidden="true" /></a>
          <FeaturedProperties lang={lang} />
        </div>
      </div>
    </section>
  );
}

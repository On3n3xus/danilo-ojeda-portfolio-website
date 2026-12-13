import { useEffect, useRef, useState } from "react";
import { pageHref, type Language } from "../language";
import "./skyline-hero.css";

const chapters = [
  {
    exterior: "/images/gyu-kaku/exterior-night.webp",
    detail: "/images/gyu-kaku/dining.webp",
    id: "gyu-kaku",
    title: "Gyu-Kaku",
    emphasis: "Japanese BBQ",
    en: {
      location: "Lyn-Lake · Minneapolis",
      description: "The restaurant and building at 3025 Lyndale Avenue South are for sale. Guests can grill at their tables and visit the bar and lounge downstairs.",
      link: "View the offering",
    },
    es: {
      location: "Lyn-Lake · Minneapolis",
      description: "Se venden el restaurante y el inmueble en 3025 Lyndale Avenue South. El comedor tiene parrillas en las mesas y en la planta inferior hay un bar y un salón.",
      link: "Ver la oferta",
    },
  },
  {
    exterior: "/images/rush-creek/014.webp",
    detail: "/images/rush-creek/008.webp",
    id: "village-at-rush-creek",
    title: "The Village at",
    emphasis: "Rush Creek",
    en: {
      location: "Maple Grove · Minnesota",
      description: "WYN Group is leasing 1,200 to 15,000 square feet of retail space near Hy-Vee at Bass Lake Road and County Road 101.",
      link: "View leasing details",
    },
    es: {
      location: "Maple Grove · Minnesota",
      description: "WYN Group ofrece locales de 1,200 a 15,000 pies cuadrados en alquiler cerca de Hy-Vee, en la esquina de Bass Lake Road y County Road 101.",
      link: "Ver detalles del alquiler",
    },
  },
];

const copy = {
  en: {
    labels: ["Twin Cities", "For sale", "For lease", "About me"],
    nav: "Explore the portfolio",
    market: "Twin Cities, MN",
    specialty: "Commercial real estate",
    listings: "View listings",
    studies: "Explore property studies",
    next: "Scroll to explore",
    intro: "Meet",
    bio: "I help investors and business owners buy, sell and lease commercial space in the Twin Cities. I start with what the building earns and how people use it.",
    contact: "Talk with me",
    about: "About Danilo",
  },
  es: {
    labels: ["Mi mercado", "En venta", "En alquiler", "Sobre mí"],
    nav: "Explorar el portafolio",
    market: "Minneapolis y Saint Paul",
    specialty: "Inmuebles comerciales",
    listings: "Ver propiedades",
    studies: "Estudios de propiedades",
    next: "Desplázate para explorar",
    intro: "Soy",
    bio: "Ayudo a inversionistas y empresarios a comprar, vender y alquilar locales en Minneapolis y Saint Paul. Primero analizo los ingresos y el uso del inmueble.",
    contact: "Hablemos",
    about: "Sobre Danilo",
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
// becomes a reversible part of chapter one, independent of elapsed time.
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
    start,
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

function useStory() {
  const section = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const select = useRef((_index: number) => {});

  useEffect(() => {
    const root = section.current;
    if (!root) return;
    const masthead = document.querySelector<HTMLElement>(".masthead");
    const stage = root.querySelector<HTMLElement>(".story-stage")!;
    const scenes = Array.from(stage.querySelectorAll<HTMLElement>(".story-scene"));
    const bars = stage.querySelectorAll<HTMLElement>(".story-nav button");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const camera = downtownCamera(scenes[0]);
    let index = 0;
    let frame = 0;
    let visible = true;

    // One continuous timeline drives the photographs, window frames and chapter controls.
    function render(position: number) {
      const current = Math.min(scenes.length - 1, Math.floor(position + .1));
      if (current !== index) {
        index = current;
        setActive(index);
      }
      scenes.forEach((scene, i) => {
        const local = position - i;
        const incoming = i === 0 ? 1 : blend((local + .2) / .2);
        const outgoing = i === scenes.length - 1 ? 0 : blend((local - .8) / .2);
        scene.style.opacity = String(incoming);
        scene.style.visibility = incoming === 0 || outgoing === 1 ? "hidden" : "visible";
        scene.style.setProperty("--travel", String(clamp(local)));
        scene.style.setProperty("--reveal", String(blend((local - .36) / .26)));
        scene.style.setProperty("--caption", String(blend((local + .1) / .1) * (1 - outgoing)));
        bars[i].style.setProperty("--fill", String(clamp(local)));
      });
    }

    const update = () => {
      frame = 0;
      if (document.hidden) return;
      const bounds = root.getBoundingClientRect();
      const height = stage.offsetHeight;
      const cover = String(bounds.bottom > (masthead?.offsetHeight ?? 0));
      if (root.dataset.cover !== cover) root.dataset.cover = cover;
      if (bounds.bottom <= 0 || bounds.top > innerHeight) {
        visible = false;
        camera.reset();
        return;
      }
      visible = true;
      const runway = bounds.height - height;
      const scrollable = !reduced.matches && runway > 0;
      const position = scrollable ? clamp(-bounds.top / runway) * scenes.length : index + .15;
      camera.update(position, scrollable);
      render(position);
    };
    const schedule = () => {
      if (!frame && !document.hidden) frame = requestAnimationFrame(update);
    };
    select.current = (next) => {
      const bounds = root.getBoundingClientRect();
      const runway = bounds.height - stage.offsetHeight;
      if (reduced.matches || runway <= 0) {
        if (bounds.top < 0) window.scrollTo({ top: scrollY + bounds.top, behavior: "instant" });
        render(next + .15);
        return;
      }
      if (next === 0 && Math.abs(bounds.top) < 1) {
        camera.start();
        return;
      }
      // Land beyond each dissolve, with the destination caption fully visible.
      const stop = next === 0 ? 0 : (next + .17) / scenes.length;
      window.scrollTo({ top: scrollY + bounds.top + stop * runway, behavior: "smooth" });
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    });
    const onScroll = () => { if (visible) schedule(); };
    const onVisibility = () => { if (document.hidden) camera.reset(); else schedule(); };
    observer.observe(root);
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", schedule);
    document.addEventListener("visibilitychange", onVisibility);
    reduced.addEventListener("change", schedule);
    return () => {
      observer.disconnect();
      camera.dispose();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", schedule);
      document.removeEventListener("visibilitychange", onVisibility);
      reduced.removeEventListener("change", schedule);
    };
  }, []);
  return { section, active, select };
}

export default function SkylineHero({ lang }: { lang: Language }) {
  const { section, active, select } = useStory();
  const t = copy[lang];
  const deals = pageHref("/opportunities", lang);

  return (
    <section className="city-story" ref={section} aria-label={t.nav}>
      <div className="story-stage">
        <div className="story-scene story-city" inert={active !== 0}>
          <div className="story-view" aria-hidden="true">
            <img ref={checkPhoto} className="story-photo" src="/images/twin-cities-hero.webp" alt="" fetchPriority="high" />
            <div className="story-windows"><span /><span /></div>
            <video className="downtown-camera" muted playsInline preload="auto" tabIndex={-1} />
          </div>
          <div className="story-intro">
            <p className="story-location"><span>{t.market}</span> <span>{t.specialty}</span></p>
            <h1>Danilo Ojeda<span className="sr-only"> | {t.specialty}</span></h1>
            <div className="story-links">
              <a href={deals}>{t.listings} <span className="arrow northeast" aria-hidden="true" /></a>
              <a href="#work">{t.studies} <span className="arrow down" aria-hidden="true" /></a>
            </div>
          </div>
          <button type="button" className="story-scroll" onClick={() => select.current(1)}>
            {t.next}<span className="arrow down" aria-hidden="true" />
          </button>
        </div>
        {chapters.map((chapter, i) => (
          <div className="story-scene story-property" key={chapter.id} inert={active !== i + 1}>
            <img ref={checkPhoto} className="story-photo" src={chapter.exterior} alt="" fetchPriority="low" />
            <img ref={checkPhoto} className="story-photo story-detail" src={chapter.detail} alt="" fetchPriority="low" />
            <div className="story-caption">
              <p className="story-location">{chapter[lang].location}</p>
              <h2>{chapter.title} <em>{chapter.emphasis}</em></h2>
              <p>{chapter[lang].description}</p>
              <a href={deals + "#" + chapter.id}>{chapter[lang].link} <span className="arrow northeast" aria-hidden="true" /></a>
            </div>
          </div>
        ))}
        <div className="story-scene story-broker" inert={active !== chapters.length + 1}>
          <div className="story-portrait">
            <picture>
              <source type="image/avif" srcSet="/danilo-headshot-640.avif 640w, /danilo-headshot-960.avif 960w" sizes="(max-width: 650px) 65vw, 42vw" />
              <img src="/danilo-headshot-640.webp" alt="Danilo Ojeda" width="640" height="1803" />
            </picture>
          </div>
          <div className="story-caption">
            <p className="story-location">WYN Group</p>
            <h2>{t.intro} <em>Danilo Ojeda</em></h2>
            <p>{t.bio}</p>
            <div className="story-links">
              <a href="#contact">{t.contact} <span className="arrow down" aria-hidden="true" /></a>
              <a href="#record">{t.about} <span className="arrow down" aria-hidden="true" /></a>
            </div>
          </div>
        </div>
        <nav className="story-nav" aria-label={t.nav}>
          {t.labels.map((label, i) => (
            <button key={label} type="button" aria-current={i === active ? "step" : undefined} onClick={() => select.current(i)}>
              <span aria-hidden="true">0{i + 1}</span>{label}
            </button>
          ))}
        </nav>
      </div>
    </section>
  );
}

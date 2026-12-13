import { useEffect, useRef, useState, type MouseEvent } from "react";
import LanguageSwitch from "./LanguageSwitch";
import { pageHref, type Language } from "../language";
import "./primary-navigation.css";

const sections = [
  { href: "/opportunities", en: "Deals & searches", es: "Oportunidades y búsquedas" },
  { href: "#work", en: "Property studies", es: "Estudios de propiedades" },
  { href: "#record", en: "About", es: "Sobre mí" },
  { href: "/ai-work", en: "AI work", es: "Proyectos de IA" },
];

function highlightLink(panel: HTMLElement, target: EventTarget | null) {
  if (panel.dataset.open === "true") return;
  const link = target instanceof Element ? target.closest("a") : null;
  if (!link || !panel.contains(link)) {
    delete panel.dataset.tracking;
    return;
  }
  panel.style.setProperty("--link-left", link.offsetLeft + "px");
  panel.style.setProperty("--link-width", link.offsetWidth + "px");
  panel.dataset.tracking = "true";
}

export default function PrimaryNavigation({ currentPath, lang }: { currentPath: string; lang: Language }) {
  const menuLabel = lang === "es" ? "Menú" : "Menu";
  const [open, setOpen] = useState(false);
  const [section, setSection] = useState("");
  const navRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (currentPath !== "/") return;
    // Mark the in-page destination as it passes beneath the sticky header.
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const hash = "#" + entry.target.id;
        if (entry.isIntersecting) setSection(hash);
        else setSection(previous => previous === hash ? "" : previous);
      }
    }, { rootMargin: "-94px 0px -60% 0px" });
    for (const { href } of sections) {
      if (!href.startsWith("#")) continue;
      const target = document.querySelector(href);
      if (target) observer.observe(target);
    }
    return () => observer.disconnect();
  }, [currentPath]);

  useEffect(() => {
    if (!open) return;
    const breakpoint = window.matchMedia("(max-width: 1024px)");
    const close = () => setOpen(false);
    // Keep the backdrop through touch release so a tap cannot activate a link underneath.
    const closeOutside = (event: Event) => {
      if (event.target instanceof Node && !navRef.current?.contains(event.target)) close();
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("click", closeOutside);
    document.addEventListener("keydown", escape);
    window.addEventListener("hashchange", close);
    breakpoint.addEventListener("change", close);
    return () => {
      document.removeEventListener("click", closeOutside);
      document.removeEventListener("keydown", escape);
      window.removeEventListener("hashchange", close);
      breakpoint.removeEventListener("change", close);
    };
  }, [open]);

  function followLink(event: MouseEvent<HTMLAnchorElement>) {
    if (!open || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    setOpen(false);
    if (event.currentTarget.pathname !== window.location.pathname || !event.currentTarget.hash) return;
    const section = document.getElementById(event.currentTarget.hash.slice(1));
    if (section) {
      section.tabIndex = -1;
      section.focus({ preventScroll: true });
    }
  }

  return (
    <nav ref={navRef} aria-label={lang === "es" ? "Navegación principal" : "Primary navigation"} onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }}>
      <button
        type="button"
        className="nav-toggle"
        ref={buttonRef}
        aria-label={menuLabel}
        aria-expanded={open}
        aria-controls="primary-sections"
        onClick={() => setOpen(!open)}
      >
        <span className="nav-toggle-label">{menuLabel}</span>
        <span className="nav-toggle-icon" aria-hidden="true" />
      </button>
      <div
        id="primary-sections"
        className="nav-sections"
        data-open={open}
        onPointerOver={event => highlightLink(event.currentTarget, event.target)}
        onPointerLeave={event => highlightLink(event.currentTarget, event.currentTarget.querySelector("a:focus-visible"))}
        onFocus={event => highlightLink(event.currentTarget, event.target)}
        onBlur={event => highlightLink(event.currentTarget, event.relatedTarget)}
      >
        {sections.map(({ href, ...labels }, i) => (
          <a
            key={href}
            href={href.startsWith("#") ? (currentPath === "/" ? href : pageHref("/", lang) + href) : pageHref(href, lang)}
            aria-current={href === currentPath ? "page" : section === href ? "location" : undefined}
            onClick={followLink}
          >
            <span className="nav-number" data-index={String(i + 1).padStart(2, "0")} aria-hidden="true" />
            {labels[lang]}
            <span className="arrow northeast" aria-hidden="true" />
          </a>
        ))}
        <LanguageSwitch path={currentPath} lang={lang} icon={
          <svg className="nav-globe" aria-hidden="true" width="17" height="17" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="10" />
            <ellipse cx="12" cy="12" rx="4.4" ry="10" />
            <path d="M2 12h20" />
          </svg>
        } />
      </div>
      <a className="header-contact" href={currentPath === "/" ? "#contact" : pageHref("/", lang) + "#contact"} onClick={followLink}>
        <span className="contact-label-full">{lang === "es" ? "Hablemos de tu propiedad" : "Discuss a property"}</span>
        <span className="contact-label-short">{lang === "es" ? "Contacto" : "Contact"}</span>
        <span className="arrow northeast" aria-hidden="true" />
      </a>
    </nav>
  );
}

import { useEffect, useRef, useState, type MouseEvent } from "react";
import LanguageSwitch from "./LanguageSwitch";
import { pageHref, type Language } from "../language";

const sections = [
  { href: "/opportunities", en: "Deals & searches", es: "Oportunidades y búsquedas",
    icon: "M3 20V5a2 2 0 0 1 2-2h9v6M7 7h3M7 11h2M2 20h8M19 15a4.5 4.5 0 1 1-9 0 4.5 4.5 0 1 1 9 0Zm-1.3 3.2 3.8 3.8" },
  { href: "#work", en: "Property studies", es: "Estudios de propiedades",
    icon: "M2 21h20M4 21V5l10-3v19M14 9h6v12M8 8h2m-2 4h2m-2 4h2m7-3h.5M17 17h.5" },
  { href: "#record", en: "About", es: "Sobre mí",
    icon: "M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21a8 7 0 0 1 16 0" },
  { href: "/ai-work", en: "AI work", es: "Proyectos de IA",
    icon: "M5 5h14v14H5zM10 10h4v4h-4zM9 2v3m6-3v3m-6 14v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3" },
];

function MenuIcon({ path }: { path: string }) {
  return (
    <svg className="nav-icon" aria-hidden="true" width="20" height="20" viewBox="0 0 24 24">
      <path d={path} />
    </svg>
  );
}

export default function PrimaryNavigation({ currentPath, lang }: { currentPath: string; lang: Language }) {
  const menuLabel = lang === "es" ? "Menú" : "Menu";
  const [open, setOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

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
      <div id="primary-sections" className="nav-sections" data-open={open}>
        {sections.map(({ href, icon, ...labels }) => (
          <a
            key={href}
            href={href.startsWith("#") ? (currentPath === "/" ? href : pageHref("/", lang) + href) : pageHref(href, lang)}
            aria-current={href === currentPath ? "page" : undefined}
            onClick={followLink}
          ><MenuIcon path={icon} />{labels[lang]}</a>
        ))}
        <LanguageSwitch path={currentPath} lang={lang} icon={
          <MenuIcon path="M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM2 12h20M12 2c-5.5 5-5.5 15 0 20 5.5-5 5.5-15 0-20Z" />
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

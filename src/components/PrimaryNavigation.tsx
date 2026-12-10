import { useEffect, useRef, useState, type MouseEvent } from "react";
import LanguageSwitch from "./LanguageSwitch";
import { pageHref, type Language } from "../language";

const sections = [
  { href: "/opportunities", en: "Deals & searches", es: "Oportunidades y búsquedas" },
  { href: "#work", en: "Property studies", es: "Estudios de propiedades" },
  { href: "#record", en: "About", es: "Sobre mí" },
  { href: "/ai-work", en: "AI work", es: "Proyectos de IA" },
];

export default function PrimaryNavigation({ currentPath, lang }: { currentPath: string; lang: Language }) {
  const [open, setOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const breakpoint = window.matchMedia("(max-width: 1024px)");
    const close = () => setOpen(false);
    const closeOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !navRef.current?.contains(event.target)) close();
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("keydown", escape);
    window.addEventListener("hashchange", close);
    breakpoint.addEventListener("change", close);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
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
        aria-expanded={open}
        aria-controls="primary-sections"
        onClick={() => setOpen(!open)}
      >
        {lang === "es" ? "Menú" : "Menu"} <span className="nav-chevron" aria-hidden="true" />
      </button>
      <div id="primary-sections" className="nav-sections" data-open={open}>
        {sections.map(({ href, ...labels }) => (
          <a
            key={href}
            href={href.startsWith("#") ? (currentPath === "/" ? href : pageHref("/", lang) + href) : pageHref(href, lang)}
            aria-current={href === currentPath ? "page" : undefined}
            onClick={followLink}
          >{labels[lang]}</a>
        ))}
        <LanguageSwitch path={currentPath} lang={lang} />
      </div>
      <a className="header-contact" href={currentPath === "/" ? "#contact" : pageHref("/", lang) + "#contact"} onClick={followLink}>
        <span className="contact-label-full">{lang === "es" ? "Hablemos de tu propiedad" : "Discuss a property"}</span>
        <span className="contact-label-short">{lang === "es" ? "Contacto" : "Contact"}</span>
        <span className="arrow northeast" aria-hidden="true" />
      </a>
    </nav>
  );
}

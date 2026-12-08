import { useEffect, useRef, useState, type MouseEvent } from "react";

const sections = [
  { href: "/opportunities", label: "Deals & searches" },
  { href: "#work", label: "Property studies" },
  { href: "#record", label: "About" },
  { href: "/ai-work", label: "AI work" },
];

export default function PrimaryNavigation({ currentPath }: { currentPath: string }) {
  const [open, setOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const breakpoint = window.matchMedia("(max-width: 800px), (pointer: coarse) and (max-width: 1024px)");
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
    <nav ref={navRef} aria-label="Primary navigation" onBlur={(event) => {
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
        Menu <span className="nav-chevron" aria-hidden="true" />
      </button>
      <div id="primary-sections" className="nav-sections" data-open={open}>
        {sections.map(({ href, label }) => (
          <a
            key={href}
            href={currentPath !== "/" && href.startsWith("#") ? "/" + href : href}
            aria-current={href === currentPath ? "page" : undefined}
            onClick={followLink}
          >{label}</a>
        ))}
      </div>
      <a className="header-contact" href={currentPath === "/" ? "#contact" : "/#contact"} onClick={followLink}>
        <span className="contact-label-full">Discuss a property</span>
        <span className="contact-label-short">Contact</span>
        <span className="arrow northeast" aria-hidden="true" />
      </a>
    </nav>
  );
}

import { useEffect } from "react";
import PortfolioBrand from "./components/PortfolioBrand";
import LanguageSwitch from "./components/LanguageSwitch";
import { pageHref, type Language } from "./language";
import { legalMetadata, type LegalPageKind } from "./data/legalContent";
import { emailAddress as contactEmail } from "./data/brokerageContact";
import "./legal.css";

export function LegalPage({ kind, lang = "en" }: { kind: LegalPageKind; lang?: Language }) {
  const es = lang === "es";
  const page = legalMetadata(kind, lang);
  const home = pageHref("/", lang);
  const indexTitle = es ? "En esta página" : "On this page";
  const sectionLinks = page.sections.map(section => <a key={section.id} href={`#${section.id}`}>{section.title}</a>);

  useEffect(() => {
    const title = `${page.label} | Danilo Ojeda`;
    const url = `https://daniloojeda.com${pageHref("/" + kind, lang)}`;
    const tags = [
      ['meta[name="description"]', page.summary],
      ['meta[property="og:title"]', title],
      ['meta[property="og:description"]', page.summary],
      ['meta[property="og:url"]', url],
      ['meta[name="twitter:title"]', title],
      ['meta[name="twitter:description"]', page.summary],
    ];
    const previousTags = tags.map(([selector, content]) => {
      const element = document.querySelector<HTMLMetaElement>(selector);
      const previous = element?.content;
      if (element) element.content = content;
      return { element, previous };
    });
    const alternateLinks = Array.from(document.querySelectorAll<HTMLLinkElement>('link[rel="alternate"][hreflang]')).map(element => {
      const previous = element.href;
      if (element.hreflang === "en" || element.hreflang === "es") {
        element.href = "https://daniloojeda.com" + pageHref("/" + kind, element.hreflang);
      }
      return { element, previous };
    });
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const previousCanonical = canonical?.href;
    const previousTitle = document.title;
    document.title = title;
    if (canonical) canonical.href = url;

    return () => {
      document.title = previousTitle;
      alternateLinks.forEach(({ element, previous }) => { element.href = previous; });
      if (canonical && previousCanonical) canonical.href = previousCanonical;
      previousTags.forEach(({ element, previous }) => {
        if (element && previous !== undefined) element.content = previous;
      });
    };
  }, [kind, page.label, page.summary, lang]);

  return <div className="policy-shell">
    <a className="policy-skip" href="#policy-content">{es ? "Saltar al contenido" : "Skip to content"}</a>
    <header className="policy-bar">
      <div className="policy-wrap policy-nav">
        <PortfolioBrand homeHref={home} lang={lang} />
        <div className="policy-actions"><LanguageSwitch lang={lang} path={`/${kind}`} /><a href={home} className="policy-back"><span aria-hidden="true">← </span>{es ? "Volver al portafolio" : "Back to portfolio"}</a></div>
      </div>
    </header>
    <main id="policy-content" tabIndex={-1}>
      <div className="policy-head">
        <div className="policy-wrap">
          <h1>{page.label}</h1>
          <p>{page.summary}</p>
          <time dateTime="2026-12-09">{es ? "Última actualización: 9 de diciembre de 2026" : "Last updated December 9, 2026"}</time>
        </div>
      </div>
      <div className="policy-wrap policy-columns">
        <aside className="policy-index">
          <nav className="policy-index-desktop" aria-label={indexTitle}>
            <h2>{indexTitle}</h2>
            {sectionLinks}
          </nav>
          <details className="policy-index-mobile">
            <summary>{indexTitle}</summary>
            <nav aria-label={indexTitle}>{sectionLinks}</nav>
          </details>
        </aside>
        <article className="policy-copy">
          {page.sections.map(section => <section key={section.id} id={section.id}>
            <h2>{section.title}</h2>
            {section.content}
          </section>)}
        </article>
      </div>
    </main>
    <footer className="policy-footer">
      <div className="policy-wrap">
        <PortfolioBrand homeHref={home} lang={lang} />
        <nav aria-label={es ? "Pie de página" : "Footer"}>
          <a href={pageHref("/privacy", lang)} aria-current={kind === "privacy" ? "page" : undefined}>{es ? "Privacidad" : "Privacy"}</a>
          <a href={pageHref("/terms", lang)} aria-current={kind === "terms" ? "page" : undefined}>{es ? "Condiciones" : "Terms"}</a>
          <a href={`mailto:${contactEmail}`}>{es ? "Contacto" : "Contact"}</a>
        </nav>
      </div>
    </footer>
  </div>;
}

import { useState, type KeyboardEvent } from "react";
import { pageHref, type Language } from "../language";
import type { getCurrentDeals } from "../data/brokerageOpportunities";
import { LocationOptions } from "./DealFilters";
import "./deals-hero.css";

const views = [
  { file: "008", en: "Storefronts", es: "Locales" },
  { file: "005", en: "Reference plan", es: "Plano de referencia" },
  { file: "014", en: "Aerial", es: "Vista aérea" },
];

type Deal = ReturnType<typeof getCurrentDeals>[number];

// Shadcn Studio Pro Hero 72, adapted for the published WYN inventory.
function SearchPanel({ lang, locations, onSearch }: {
  lang: Language; locations: string[]; onSearch: (transaction: string, location: string) => void;
}) {
  const es = lang === "es";
  const [mode, setMode] = useState("sale");
  const [location, setLocation] = useState("");
  const modes = [
    { id: "sale", label: es ? "Comprar" : "Buy" },
    { id: "lease", label: es ? "Alquilar" : "Lease" },
    { id: "sell", label: es ? "Vender" : "Sell" },
  ];
  return (
    <form className="deal-search-panel" aria-label={es ? "Buscar propiedades" : "Property search"}
      onSubmit={event => {
        event.preventDefault();
        onSearch(mode, location);
      }}>
      <fieldset>
        <legend className="sr-only">{es ? "Quiero" : "I want to"}</legend>
        {modes.map(item => (
          <label key={item.id}>
            <input type="radio" name="mode" value={item.id}
              checked={mode === item.id} onChange={() => setMode(item.id)} />
            <span>{item.label}</span>
          </label>
        ))}
      </fieldset>
      <div className="deal-search-action">
        {mode === "sell" ? (
          <a href={pageHref("/", lang) + "#seller-contact"}>
            {es ? "Háblame de tu inmueble" : "Tell me about your property"}
            <span className="arrow northeast" aria-hidden="true" />
          </a>
        ) : (
          <>
            <label>
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
                <circle cx="12" cy="10" r="2.8" />
              </svg>
              <span className="sr-only">{es ? "Ubicación" : "Location"}</span>
              <select name="location" value={location} onChange={event => setLocation(event.target.value)}>
                <LocationOptions locations={locations} lang={lang} />
              </select>
            </label>
            <button type="submit">{es ? "Buscar" : "Search"} <span className="arrow down" aria-hidden="true" /></button>
          </>
        )}
      </div>
    </form>
  );
}

function RushCreekPreview({ deal, lang, onOpen }: { deal: Deal; lang: Language; onOpen: () => void }) {
  const es = lang === "es";
  const [view, setView] = useState(0);
  const [failed, setFailed] = useState(false);
  const photo = deal.gallery?.find(image => image.src.endsWith("/" + views[view].file + ".webp"));
  const isPlan = views[view].file === "005";
  const size = deal.sizeRange?.map(value => value.toLocaleString("en-US")).join("–");
  function selectView(index: number) {
    if (view === index) return;
    setFailed(false);
    setView(index);
  }
  function step(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const delta = event.key === "ArrowRight" ? 1 : -1;
    const next = (view + delta + views.length) % views.length;
    event.currentTarget.querySelectorAll("button")[next].focus();
    selectView(next);
  }
  return (
    <figure className="deal-preview">
      <div className="deal-preview-tabs" role="group" aria-label={deal.title} onKeyDown={step}>
        {views.map((item, index) => (
          <button key={item.file} type="button" aria-pressed={view === index} onClick={() => selectView(index)}>
            {item[lang]}
          </button>
        ))}
      </div>
      {photo && !failed ? (
        <a className="deal-preview-image" href={photo.src} target="_blank" rel="noopener noreferrer"
          onPointerMove={event => {
            if (!isPlan || event.pointerType !== "mouse") return;
            const sheet = event.currentTarget;
            const bounds = sheet.getBoundingClientRect();
            sheet.style.setProperty("--lens-x", `${event.clientX - bounds.left}px`);
            sheet.style.setProperty("--lens-y", `${event.clientY - bounds.top}px`);
          }}
          aria-label={`${es ? "Ampliar en otra pestaña" : "Enlarge in a new tab"} · ${photo[lang]}`}>
          <img key={photo.src} src={photo.src} alt={photo[lang]} width={photo.width} height={photo.height}
            className={isPlan ? "reference-plan" : undefined}
            fetchPriority="high" onError={() => setFailed(true)} />
          {isPlan && <span className="deal-plan-lens" aria-hidden="true" style={{ backgroundImage: `url(${photo.src})` }} />}
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6" />
          </svg>
        </a>
      ) : (
        <div className="deal-preview-image" role="status">{es ? "Imagen no disponible" : "Image unavailable"}</div>
      )}
      <figcaption>
        <a href={`#${deal.id}`} onClick={onOpen}>
          <span>
            <strong>{deal.title}</strong>
            <small>
              {deal.category} · <span>{deal.location}</span>
              {size && <> · <span>{size} {es ? "pies²" : "SF"}</span></>}
            </small>
          </span>
          <span className="arrow down" aria-hidden="true" />
        </a>
      </figcaption>
    </figure>
  );
}

export default function DealsHero({ lang, featured, locations, onSearch, onOpenFeatured }: {
  lang: Language; featured?: Deal; locations: string[];
  onSearch: (transaction: string, location: string) => void;
  onOpenFeatured: () => void;
}) {
  const es = lang === "es";
  return (
    <header className="deals-hero">
      <div className="container deals-hero-layout">
        <div className="deals-hero-copy">
          <h1 id="opportunities-title">{es ? "Oportunidades y búsquedas" : "Deals & client searches"}</h1>
          <p>{es
            ? "Busca un inmueble con WYN Group o cuéntame qué quieres vender."
            : "Explore WYN Group listings or tell me about a property you want to sell."}</p>
          <SearchPanel lang={lang} locations={locations} onSearch={onSearch} />
          <nav className="deals-quick-links" aria-label={es ? "Explorar las oportunidades" : "Browse listings"}>
            <a href="#for-sale">{es ? "Comprar" : "Buy"}</a>
            <a href="#for-lease">{es ? "Alquilar" : "Lease"}</a>
            <a href="#businesses">{es ? "Negocios" : "Businesses"}</a>
            <a href={pageHref("/", lang) + "#seller-contact"}>{es ? "Vender" : "Sell"}</a>
          </nav>
          <a className="text-link" href="#client-searches">
            {es ? "Qué buscan compradores e inquilinos" : "What buyers and tenants need"} <span className="arrow down" aria-hidden="true" />
          </a>
        </div>
        {featured && <RushCreekPreview deal={featured} lang={lang} onOpen={onOpenFeatured} />}
      </div>
    </header>
  );
}

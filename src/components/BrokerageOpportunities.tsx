import { wynListings } from "../data/wynListings";
import { track } from "@vercel/analytics";
import { useEffect, useState, type FormEvent } from "react";
import { pageHref, type Language } from "../language";
import { inquiryEmail } from "../data/brokerageContact";
import { getClientSearches, getCurrentDeals, type PropertyMedia } from "../data/brokerageOpportunities";
import PropertyGallery from "./PropertyGallery";
import DealsHero from "./DealsHero";
import DealFilters from "./DealFilters";
import { allDeals, locationOf, matchesDeal } from "../data/dealFilters";

type LanguageProps = { lang?: Language };

const searchGroups = [
  {
    kind: "buyer",
    en: {
      title: "Buyer searches",
      invitation: "Have a property for sale? Send the address, asking price, and size so I can check it against my buyers’ criteria.",
      action: "Send a property for sale",
      subject: "Property for a buyer",
      prompts: ["Property address or listing link:", "Asking price:", "Building or lot square footage:", "Current occupancy:", "When it’s available:"],
    },
    es: {
      title: "Búsquedas de compradores",
      invitation: "¿Tienes una propiedad en venta? Envíame la dirección, el precio y la superficie para ver si cumple con lo que buscan mis compradores.",
      action: "Proponer un inmueble en venta",
      subject: "Inmueble para un comprador",
      prompts: ["Dirección o enlace al anuncio:", "Precio solicitado:", "Superficie del edificio o terreno en pies cuadrados:", "Ocupación actual:", "Fecha de disponibilidad:"],
    },
  },
  {
    kind: "tenant",
    en: {
      title: "Tenant searches",
      invitation: "Have space for lease? Send the floor plan, rent, and availability so I can see which uses the space could accommodate.",
      action: "Send a space for lease",
      subject: "Space for a tenant",
      prompts: ["Space address or listing link:", "Available square footage:", "Asking rent and expenses:", "Available date:"],
    },
    es: {
      title: "Búsquedas de inquilinos",
      invitation: "¿Tienes un espacio en alquiler? Envíame el plano, la renta y la disponibilidad para ver qué usos admite el local.",
      action: "Proponer un espacio en alquiler",
      subject: "Espacio para un inquilino",
      prompts: ["Dirección o enlace al anuncio:", "Superficie disponible en pies cuadrados:", "Renta solicitada y gastos:", "Fecha de disponibilidad:"],
    },
  },
] as const;

function PropertyFacts({ property, lang, detailed = false }: {
  property: PropertyMedia; lang: Language; detailed?: boolean;
}) {
  const es = lang === "es";
  const includesBusiness = "businessPrice" in property;
  const priceLabel = includesBusiness ? (es ? "Inmueble" : "Real estate") : (es ? "Precio de venta" : "Asking price");
  const areaLabel = includesBusiness ? (es ? "Superficie aprox." : "Approx. building area") : (es ? "Área rentable aprox." : "Approx. leasable area");
  return (
    <dl className="property-facts">
      {includesBusiness && <div><dt>{es ? "Negocio" : "Business"}</dt>
        <dd>${property.businessPrice.toLocaleString("en-US")}</dd></div>}
      <div><dt>{priceLabel}</dt><dd>${property.price.toLocaleString("en-US")}</dd></div>
      <div><dt>{areaLabel}</dt><dd>{property.areaSF.toLocaleString("en-US")} {es ? "pies²" : "SF"}</dd></div>
      {detailed && !includesBusiness && <div><dt>{es ? "Precio aprox. por pie²" : "Approx. price per SF"}</dt>
        <dd>${(property.price / property.areaSF).toFixed(2)}</dd></div>}
    </dl>
  );
}

function PropertyActions({ property, lang }: { property: PropertyMedia; lang: Language }) {
  const es = lang === "es";
  const hasTour = "tour" in property;
  return (
    <div className="property-actions">
      <a className="hero-button" href={hasTour ? property.tour : property.memorandum}>
        {hasTour ? (es ? "Recorrido en 3D" : "Take the 3D tour") : (es ? "Ver oferta (PDF)" : "View offering memo (PDF)")}
        <span className="arrow northeast" aria-hidden="true" />
      </a>
      <a className="text-link" href={hasTour ? property.brochure : property.financials}>
        {hasTour ? (es ? "Ver folleto (PDF)" : "View brochure (PDF)") : (es ? "Solicitar datos financieros (NDA)" : "Request financials (NDA)")}
        <span className="arrow northeast" aria-hidden="true" />
      </a>
    </div>
  );
}

export function HomepageOpportunities({ lang = "en" }: LanguageProps) {
  const es = lang === "es";
  const href = pageHref("/opportunities", lang);
  const currentDeals = getCurrentDeals(lang);
  const clientSearches = getClientSearches(lang);
  const deal = currentDeals.find((item) => item.kind === "property") ?? currentDeals[0];
  const search = clientSearches.find((item) => item.kind === "buyer") ?? clientSearches[0];
  if (!deal && !search) return null;

  return (
    <section className="home-opportunities" id="featured-deals" aria-labelledby="home-opportunities-title">
      <div className="container">
        <div className="section-intro">
          <h2 id="home-opportunities-title">{es ? "Oportunidades y búsquedas" : "Deals & client searches"}</h2>
          <a className="text-link" href={href}>{es ? "Ver todas las oportunidades y búsquedas" : "View all deals and searches"} <span className="arrow northeast" aria-hidden="true" /></a>
        </div>
        <div className="deal-grid">
          {deal && (
            <article className={deal.property ? "deal-card featured-property" : "deal-card"}>
              {deal.property && <PropertyGallery photos={deal.property.photos} title={deal.title} lang={lang} />}
              <div className="deal-copy">
                <p className="deal-category">{es ? "En venta con WYN" : "For sale with WYN"}</p>
                <h3>{deal.title}</h3>
                <p className="opportunity-area">{deal.area}</p>
                {deal.property ? <PropertyFacts property={deal.property} lang={lang} /> : <p>{deal.terms}</p>}
                <a className="text-link" href={href + "#" + (deal.property?.id ?? "available-properties")}>
                  {deal.property && "tour" in deal.property
                    ? (es ? "Ver inmueble y recorrido 3D" : "View property & 3D tour")
                    : (es ? "Ver detalles de la oferta" : "View offering details")}
                  <span className="arrow northeast" aria-hidden="true" />
                </a>
              </div>
            </article>
          )}
          {search && (
            <article className="deal-card" id="client-search">
              <p className="deal-category">{search.kind === "buyer" ? (es ? "Búsqueda de comprador" : "Buyer search") : (es ? "Búsqueda de inquilino" : "Tenant search")}</p>
              <h3>{search.title}</h3>
              <p className="opportunity-area">{search.area}</p>
              {search.size && <p>{search.size}{search.budget && ` · ${search.budget}`}</p>}
              <a className="text-link" href={`${href}#${search.kind}-searches`}>{es ? "Ver los requisitos" : "See search criteria"} <span className="arrow northeast" aria-hidden="true" /></a>
              <a className="text-link" href={href + "#matching-property-title"}>{es ? "Proponer una propiedad" : "Submit a matching property"} <span className="arrow northeast" aria-hidden="true" /></a>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}

const propertyFields = [
  { name: "address", en: "Property address", es: "Dirección de la propiedad", maxLength: 200 },
  { name: "size", en: "Square footage", es: "Superficie en pies cuadrados", maxLength: 40 },
  { name: "price", en: "Asking price", es: "Precio solicitado", maxLength: 80 },
  { name: "occupancy", en: "Current occupancy", es: "Ocupación actual", maxLength: 160 },
] as const;

function MatchingPropertyForm({ lang = "en" }: LanguageProps) {
  const es = lang === "es";
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [fallback, setFallback] = useState("");

  async function submitProperty(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const body = Object.fromEntries(new FormData(form));
    setStatus("sending");
    try {
      const response = await fetch("/api/matching-property", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (response.status !== 204) throw new Error("Submission failed");
      form.reset();
      setStatus("sent");
    } catch {
      setFallback(inquiryEmail(es ? "Propuesta de inmueble para un cliente" : "Matching property submission", [
        ...propertyFields.map(field => `${field[lang]}: ${body[field.name]}`),
        `${es ? "Correo de contacto" : "Reply email"}: ${body.email}`,
        `${es ? "Notas" : "Notes"}: ${body.notes}`,
      ], lang));
      setStatus("error");
      return;
    }
    track("Property submission succeeded");
  }

  return (
    <form className="matching-property" aria-labelledby="matching-property-title" aria-busy={status === "sending"} onSubmit={submitProperty}>
      <h3 id="matching-property-title">{es ? "Propón una propiedad" : "Submit a matching property"}</h3>
      <p>{es ? "Comparte un inmueble que cumpla los requisitos de un cliente. Los datos se envían directamente al correo de Danilo en WYN Group." : "Share a property that fits a client search. Your details go directly to Danilo’s WYN Group inbox."}</p>
      <fieldset className="matching-property-fields" disabled={status === "sending"} onChange={() => setStatus("idle")}>
        {propertyFields.map(field => (
          <label key={field.name}>
            {field[lang]}
            <input name={field.name} maxLength={field.maxLength} pattern={String.raw`.*\S.*`} required />
          </label>
        ))}
        <label>{es ? "Correo de contacto" : "Reply email"}<input name="email" type="email" autoComplete="email" maxLength={254} required /></label>
        <label hidden>{es ? "Sitio web" : "Website"}<input name="website" tabIndex={-1} autoComplete="off" /></label>
        <label className="matching-property-notes">{es ? "Notas (opcional)" : "Notes (optional)"}<textarea name="notes" rows={4} maxLength={2000} /></label>
      </fieldset>
      <button type="submit" disabled={status === "sending"}>{status === "sending" ? (es ? "Enviando…" : "Sending…") : (es ? "Enviar los datos de la propiedad" : "Send property details")}</button>
      {status === "sent" && <p role="status">{es ? "Gracias. Se enviaron los datos de tu propiedad." : "Thanks. Your property details were submitted."}</p>}
      {status === "error" && <p role="alert">{es ? "No se pudo confirmar el envío. Tus datos siguen en el formulario. Inténtalo de nuevo o " : "Your submission could not be confirmed. Your details are still here. Please try again or "}<a href={fallback}>{es ? "abre un correo para Danilo con los datos ya incluidos" : "open a prefilled email to Danilo"}</a>.</p>}
    </form>
  );
}

function ClientSearches({ lang = "en" }: LanguageProps) {
  const es = lang === "es";
  const clientSearches = getClientSearches(lang);
  return (
    <section className="client-searches" id="client-searches" aria-labelledby="client-searches-title">
      <h2 id="client-searches-title">{es ? "Qué buscan compradores e inquilinos" : "Buyer & tenant searches"}</h2>
      <p>{es ? "Evalúo inmuebles comerciales e industriales, centros comerciales de barrio y sitios para reurbanización en las Ciudades Gemelas. También considero espacios para restaurantes, guarderías y organizaciones sin fines de lucro." : "I look at Twin Cities retail and industrial properties, neighborhood shopping centers, and redevelopment sites. I also welcome spaces suited to restaurants, daycare, or nonprofits."}</p>
      <div className="search-groups">
        {searchGroups.map(({ kind, ...copy }) => {
          const group = copy[lang];
          const searches = clientSearches.filter((search) => search.kind === kind);
          return (
            <section key={kind} id={`${kind}-searches`} aria-labelledby={`${kind}-searches-title`}>
              <h3 id={`${kind}-searches-title`}>{group.title}</h3>
              {searches.length === 0 ? (
                <>
                  <p>{group.invitation}</p>
                  <a className="text-link" href={inquiryEmail(group.subject, group.prompts, lang)}>
                    {group.action} <span className="arrow northeast" aria-hidden="true" />
                  </a>
                </>
              ) : (
                <ul>
                  {searches.map((search) => (
                    <li key={search.title + search.area}>
                      <h4>{search.title}</h4>
                      <p className="opportunity-area">{search.area}</p>
                      <p>{search.description}</p>
                      <dl>
                        {search.size && <div><dt>{es ? "Superficie" : "Size"}</dt><dd>{search.size}</dd></div>}
                        {search.budget && <div><dt>{es ? "Presupuesto" : "Budget"}</dt><dd>{search.budget}</dd></div>}
                        {search.timing && <div><dt>{es ? "Plazo" : "Timing"}</dt><dd>{search.timing}</dd></div>}
                      </dl>
                      <a className="text-link" href={inquiryEmail(`${group.subject}: ${search.title} (${search.area})`, group.prompts, lang)}>
                        {group.action}<span className="sr-only"> {es ? "para" : "for"} {search.title} {es ? "en" : "in"} {search.area}</span>
                        <span className="arrow northeast" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          );
        })}
      </div>
      <MatchingPropertyForm lang={lang} />
    </section>
  );
}

export default function BrokerageOpportunities({ lang = "en" }: LanguageProps) {
  const es = lang === "es";
  const [filters, setFilters] = useState(allDeals);
  const availabilityEmail = es
    ? inquiryEmail("Disponibilidad de oportunidades con WYN Group", ["Anuncio o tipo de propiedad que me interesa:", "Mi pregunta:", "Mi plazo:"], lang)
    : inquiryEmail("WYN Group deal availability", ["Offering or type of property I’m interested in:", "My question:", "My timing:"]);
  const featuredDeals = getCurrentDeals(lang);
  const total = featuredDeals.length + wynListings.length;
  const locations = [...new Set([...featuredDeals, ...wynListings].map(locationOf))].sort();
  const groups = [
    { id: "for-sale", title: es ? "Inmuebles en venta" : "Properties for sale", deals: featuredDeals.filter(deal => deal.kind === "property" || deal.kind === "business-and-property"), transaction: "sale" },
    { id: "for-lease", title: es ? "Espacios en alquiler" : "Spaces for lease", deals: featuredDeals.filter(deal => deal.kind === "lease"), transaction: "lease" },
    {
      id: "businesses",
      title: es ? "Negocios en venta" : "Businesses for sale",
      transaction: "business",
      // Show mixed deals once in the full list and in both filtered searches.
      deals: featuredDeals.filter(deal => deal.kind === "business" ||
        (filters.transaction === "business" && deal.kind === "business-and-property")),
    },
  ];
  const visibleGroups = groups
    .filter(group => !filters.transaction || group.transaction === filters.transaction)
    .map(group => ({
      ...group,
      deals: group.deals.filter(deal => matchesDeal(deal, filters)),
      listings: wynListings.filter(listing => listing.transaction === group.transaction && matchesDeal(listing, filters)),
    }))
    .filter(group => group.deals.length || group.listings.length);
  const shown = visibleGroups.reduce((count, group) => count + group.deals.length + group.listings.length, 0);
  const propertyTypes = { Retail: "Comercio", Office: "Oficina", Land: "Terreno", "Commercial space": "Local comercial" } as const;

  function revealListing(id: string) {
    if (document.getElementById(id)) return;
    setFilters(allDeals);
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
  }

  // Returning to a bookmarked property can require restoring a filtered-out card.
  useEffect(() => {
    function followListing() {
      const id = window.location.hash.slice(1);
      const isListing = getCurrentDeals(lang).some(deal => (deal.property?.id ?? deal.id) === id);
      if (isListing || ["for-sale", "for-lease", "businesses"].includes(id)) revealListing(id);
    }
    window.addEventListener("hashchange", followListing);
    return () => window.removeEventListener("hashchange", followListing);
  }, [lang]);

  function search(transaction: string, location: string) {
    setFilters({ ...allDeals, transaction, location });
    const results = document.getElementById("available-properties");
    results?.focus({ preventScroll: true });
    results?.scrollIntoView();
  }

  return (
    <>
      <DealsHero lang={lang} featured={featuredDeals.find(deal => deal.id === "village-at-rush-creek")}
        locations={locations} onSearch={search} onOpenFeatured={() => revealListing("village-at-rush-creek")} />
      <div className="container opportunity-content">
        <section id="available-properties" tabIndex={-1} aria-labelledby="available-properties-title">
          <div className="deals-intro">
            <h2 id="available-properties-title">{es ? "Oportunidades con WYN" : "Current WYN deals"}</h2>
            <a className="text-link" href={availabilityEmail}>{es ? "Consultar disponibilidad" : "Ask about availability"} <span className="arrow northeast" aria-hidden="true" /></a>
          </div>
          <DealFilters lang={lang} locations={locations} filters={filters} onChange={setFilters} total={total} shown={shown} />
          {shown === 0 && (
            <p className="deals-no-results">
              {es ? "No hay anuncios que coincidan. Prueba otra zona o amplía el rango." : "No matching listings. Try another location or widen your range."}
            </p>
          )}
          {visibleGroups.map(group => (
            <section className="deal-listing-group" key={group.id} id={group.id} aria-labelledby={group.id + "-title"}>
              <h3 id={group.id + "-title"}>{group.title}</h3>
              <div className="deal-grid">
                {group.deals.map((deal) => {
                  const photos = deal.property?.photos ?? deal.gallery;
                  return (
                    <article className={photos ? "deal-card featured-property" : "deal-card"} key={deal.url} id={deal.property?.id ?? deal.id}>
                      {photos && <PropertyGallery photos={photos} title={deal.title} lang={lang} />}
                      <div className="deal-copy">
                        <p className="deal-category">{deal.category}</p>
                        <h3>{deal.title}</h3>
                        <p className="opportunity-area">{deal.area}</p>
                        {deal.property && <PropertyFacts property={deal.property} lang={lang} detailed />}
                        <p>{deal.description}</p>
                        {deal.terms && <p className="deal-terms">{deal.terms}</p>}
                        {deal.property && <PropertyActions property={deal.property} lang={lang} />}
                        <div className="deal-contact">
                          <p>{es ? "Contacto en WYN" : "WYN contact"} · {deal.contact}</p>
                          <a className="text-link" href={deal.url}>
                            {deal.kind === "lease" ? (es ? "Ver anuncio de alquiler" : "View lease listing") : (es ? "Ver el anuncio de WYN" : "View WYN offering")}<span className="sr-only"> {es ? "para" : "for"} {deal.title}</span> <span className="arrow northeast" aria-hidden="true" />
                          </a>
                        </div>
                      </div>
                    </article>
                  );
                })}
                {group.listings.map(listing => (
                  <article className="deal-card" key={listing.address + listing.title}>
                    <p className="deal-category">{es ? propertyTypes[listing.type] : listing.type}</p>
                    <h4>{listing.title}</h4>
                    <p className="opportunity-area">
                      {listing.title !== listing.address && <>{listing.address} · </>}
                      {listing.city}, {listing.state}
                    </p>
                    {"size" in listing && <p>{listing.size.toLocaleString("en-US")} {es ? "pies² anunciados" : "SF advertised"}</p>}
                    {"price" in listing && <p>{es ? "Precio anunciado" : "Asking price"} · ${listing.price.toLocaleString("en-US")}</p>}
                    <a className="text-link" href={inquiryEmail(listing.title + " · " + listing.city + ", " + listing.state, [], lang)}>
                      {es ? "Consultar disponibilidad y condiciones" : "Ask about availability and terms"}
                      <span className="arrow northeast" aria-hidden="true" />
                    </a>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </section>
        <ClientSearches lang={lang} />
      </div>
    </>
  );
}

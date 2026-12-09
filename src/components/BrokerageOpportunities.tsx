import { track } from "@vercel/analytics";
import { useState, type FormEvent } from "react";
import { inquiryEmail } from "../data/brokerageContact";
import { clientSearches, currentDeals } from "../data/brokerageOpportunities";

const availabilityEmail = inquiryEmail("WYN Group deal availability", [
  "Offering or type of property I’m interested in:", "My question:", "My timing:",
]);
const searchGroups = [
  {
    kind: "buyer",
    title: "Buyer searches",
    invitation: "Have a property for sale? Send the address, asking price, and size so I can check it against my buyers’ criteria.",
    action: "Send a property for sale",
    subject: "Property for a buyer",
    prompts: ["Property address or listing link:", "Asking price:", "Building or lot square footage:", "Current occupancy:", "When it’s available:"],
  },
  {
    kind: "tenant",
    title: "Tenant searches",
    invitation: "Have space for lease? Send the floor plan, rent, and availability so I can see which uses the space could accommodate.",
    action: "Send a space for lease",
    subject: "Space for a tenant",
    prompts: ["Space address or listing link:", "Available square footage:", "Asking rent and expenses:", "Available date:"],
  },
] as const;

export function HomepageOpportunities() {
  const deal = currentDeals.find((item) => item.category === "Property for sale") ?? currentDeals[0];
  const search = clientSearches.find((item) => item.kind === "buyer") ?? clientSearches[0];
  if (!deal && !search) return null;

  return (
    <section className="home-opportunities" aria-labelledby="home-opportunities-title">
      <div className="container">
        <div className="section-intro">
          <h2 id="home-opportunities-title">Deals &amp; client searches</h2>
          <a className="text-link" href="/opportunities">View all deals and searches <span className="arrow northeast" aria-hidden="true" /></a>
        </div>
        <div className="deal-grid">
          {deal && (
            <article className="deal-card">
              <p className="deal-category">Current WYN deal</p>
              <h3>{deal.title}</h3>
              <p className="opportunity-area">{deal.area}</p>
              <p>{deal.terms}</p>
              <a className="text-link" href="/opportunities#available-properties">See current deals <span className="arrow northeast" aria-hidden="true" /></a>
            </article>
          )}
          {search && (
            <article className="deal-card">
              <p className="deal-category">{search.kind === "buyer" ? "Buyer search" : "Tenant search"}</p>
              <h3>{search.title}</h3>
              <p className="opportunity-area">{search.area}</p>
              {search.size && <p>{search.size}{search.budget && ` · ${search.budget}`}</p>}
              <a className="text-link" href={`/opportunities#${search.kind}-searches`}>See search criteria <span className="arrow northeast" aria-hidden="true" /></a>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}

const propertyFields = [
  { name: "address", label: "Property address", maxLength: 200 },
  { name: "size", label: "Square footage", maxLength: 40 },
  { name: "price", label: "Asking price", maxLength: 80 },
  { name: "occupancy", label: "Current occupancy", maxLength: 160 },
] as const;

function MatchingPropertyForm() {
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
      setFallback(inquiryEmail("Matching property submission", [
        ...propertyFields.map(({ name, label }) => `${label}: ${body[name]}`),
        `Reply email: ${body.email}`,
        `Notes: ${body.notes}`,
      ]));
      setStatus("error");
      return;
    }
    track("Property submission succeeded");
  }

  return (
    <form className="matching-property" aria-labelledby="matching-property-title" aria-busy={status === "sending"} onSubmit={submitProperty}>
      <h3 id="matching-property-title">Submit a matching property</h3>
      <p>Share a property that fits a client search. Your details go directly to Danilo’s WYN Group inbox.</p>
      <fieldset className="matching-property-fields" disabled={status === "sending"} onChange={() => setStatus("idle")}>
        {propertyFields.map(({ name, label, maxLength }) => (
          <label key={name}>
            {label}
            <input name={name} maxLength={maxLength} pattern={String.raw`.*\S.*`} required />
          </label>
        ))}
        <label>Reply email<input name="email" type="email" autoComplete="email" maxLength={254} required /></label>
        <label hidden>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
        <label className="matching-property-notes">Notes (optional)<textarea name="notes" rows={4} maxLength={2000} /></label>
      </fieldset>
      <button type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send property details"}</button>
      {status === "sent" && <p role="status">Thanks. Your property details were submitted.</p>}
      {status === "error" && <p role="alert">Your submission could not be confirmed. Your details are still here. Please try again or <a href={fallback}>open a prefilled email to Danilo</a>.</p>}
    </form>
  );
}

function ClientSearches() {
  return (
    <section className="client-searches" id="client-searches" aria-labelledby="client-searches-title">
      <h2 id="client-searches-title">Buyer &amp; tenant searches</h2>
      <p>I look at Twin Cities retail and industrial properties, neighborhood shopping centers, and redevelopment sites. I also welcome spaces suited to restaurants, daycare, or nonprofits.</p>
      <div className="search-groups">
        {searchGroups.map((group) => {
          const searches = clientSearches.filter((search) => search.kind === group.kind);
          return (
            <section key={group.kind} id={`${group.kind}-searches`} aria-labelledby={`${group.kind}-searches-title`}>
              <h3 id={`${group.kind}-searches-title`}>{group.title}</h3>
              {searches.length === 0 ? (
                <>
                  <p>{group.invitation}</p>
                  <a className="text-link" href={inquiryEmail(group.subject, group.prompts)}>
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
                        {Object.entries({ Size: search.size, Budget: search.budget, Timing: search.timing })
                          .filter(([, value]) => value)
                          .map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
                      </dl>
                      <a className="text-link" href={inquiryEmail(`${group.subject}: ${search.title} (${search.area})`, group.prompts)}>
                        {group.action}<span className="sr-only"> for {search.title} in {search.area}</span>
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
      <MatchingPropertyForm />
    </section>
  );
}

export default function BrokerageOpportunities() {
  return (
    <>
      <header className="opportunity-hero">
        <picture aria-hidden="true">
          <source media="(max-width: 650px)" srcSet="/images/twin-cities-hero-mobile.webp" />
          <img src="/images/twin-cities-hero.webp" alt="" width="2080" height="920" />
        </picture>
        <div className="container">
          <p className="hero-byline"><span aria-hidden="true" />Twin Cities, Minnesota</p>
          <h1 id="opportunities-title">Deals &amp; <span>client searches</span></h1>
        </div>
      </header>
      <div className="container opportunity-content">
        <section id="available-properties" aria-labelledby="available-properties-title">
          <div className="deals-intro">
            <h2 id="available-properties-title">Current WYN deals</h2>
            <a className="text-link" href={availabilityEmail}>Ask about availability <span className="arrow northeast" aria-hidden="true" /></a>
          </div>
          <div className="deal-grid">
            {currentDeals.map((deal) => (
              <article className="deal-card" key={deal.url}>
                <p className="deal-category">{deal.category}</p>
                <h3>{deal.title}</h3>
                <p className="opportunity-area">{deal.area}</p>
                <p>{deal.description}</p>
                <p className="deal-terms">{deal.terms}</p>
                <div className="deal-contact">
                  <p>WYN contact · {deal.contact}</p>
                  <a className="text-link" href={deal.url}>
                    View WYN offering<span className="sr-only"> for {deal.title}</span> <span className="arrow northeast" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>
        <ClientSearches />
      </div>
    </>
  );
}

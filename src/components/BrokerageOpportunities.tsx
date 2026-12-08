import { inquiryEmail } from "../data/brokerageContact";
import { clientSearches, currentDeals } from "../data/brokerageOpportunities";

const availabilityEmail = inquiryEmail("WYN Group deal availability", [
  "Offering or type of property I’m interested in:", "My question:", "My timing:",
]);
const matchPrompts = [
  "Property address or listing link:", "Available for sale or lease:", "Size and asking price or rent:", "When it’s available:",
];
const matchSubject = "Property for a buyer or tenant";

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
        <section className="client-searches" id="client-searches" aria-labelledby="client-searches-title">
          <h2 id="client-searches-title">What I’m looking for</h2>
          {clientSearches.length === 0 ? (
            <div>
              <p>I look at Twin Cities retail and industrial properties, neighborhood shopping centers, and redevelopment sites. I also welcome spaces suited to restaurants, daycare, or nonprofits.</p>
              <a className="text-link" href={inquiryEmail(matchSubject, matchPrompts)}>
                Send a matching property <span className="arrow northeast" aria-hidden="true" />
              </a>
            </div>
          ) : (
            <ul>
              {clientSearches.map((brief) => (
                <li key={brief.title + brief.area}>
                  <h3>{brief.title}</h3>
                  <p className="opportunity-area">{brief.area}</p>
                  <p>{brief.description}</p>
                  <a className="text-link" href={inquiryEmail(`${matchSubject}: ${brief.title} (${brief.area})`, matchPrompts)}>
                    Send a matching property<span className="sr-only"> for {brief.title} in {brief.area}</span>
                    <span className="arrow northeast" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </>
  );
}

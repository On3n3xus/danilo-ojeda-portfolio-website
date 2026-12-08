import { inquiryEmail } from "../data/brokerageContact";
import { clientSearches, currentDeals } from "../data/brokerageOpportunities";

const columns = [
  {
    id: "available-properties",
    title: "Available properties",
    briefs: currentDeals,
    introduction: "Looking to buy or lease in the Twin Cities? Tell me your target area and budget, and ask about current availability.",
    action: "Ask about availability",
    subject: "Twin Cities property availability",
    prompts: ["I want to buy or lease:", "Preferred area and property type:", "Size and budget:", "Timing:"],
  },
  {
    id: "client-searches",
    title: "What I’m looking for",
    briefs: clientSearches,
    introduction: "I look at Twin Cities retail and industrial properties, neighborhood shopping centers, and redevelopment sites. I also welcome spaces suited to restaurants, daycare, or nonprofits.",
    action: "Send a matching property",
    subject: "Property for a buyer or tenant",
    prompts: ["Property address or listing link:", "Available for sale or lease:", "Size and asking price or rent:", "When it’s available:"],
  },
];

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
      <div className="container opportunity-grid">
        {columns.map(({ id, title, briefs, introduction, action, subject, prompts }) => (
          <section className="opportunity-column" key={id} id={id} aria-labelledby={`${id}-title`}>
            <h2 id={`${id}-title`}>{title}</h2>
            {briefs.length === 0 ? (
              <>
                <p>{introduction}</p>
                <a className="text-link" href={inquiryEmail(subject, prompts)}>
                  {action} <span className="arrow northeast" aria-hidden="true" />
                </a>
              </>
            ) : (
              <ul>
                {briefs.map((brief) => (
                  <li key={brief.title + brief.area}>
                    <h3>{brief.title}</h3>
                    <p className="opportunity-area">{brief.area}</p>
                    <p>{brief.description}</p>
                    <a className="text-link" href={inquiryEmail(`${subject}: ${brief.title} (${brief.area})`, prompts)}>
                      {action}<span className="sr-only"> for {brief.title} in {brief.area}</span>
                      <span className="arrow northeast" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>
    </>
  );
}

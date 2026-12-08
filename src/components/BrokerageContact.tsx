import { emailAddress, inquiryEmail, ownerInquiry, tenantInquiry } from "../data/brokerageContact";

const options = [
  {
    title: "Evaluate a property",
    audience: "Owners & investors",
    description: "Send the address or listing and the decision you’re weighing.",
    email: ownerInquiry,
  },
  {
    title: "Find a space",
    audience: "Tenants & operators",
    description: "Tell me where you want to be, how much space you need, and when you want to move in.",
    email: tenantInquiry,
  },
];

export default function BrokerageContact() {
  return (
    <section className="contact-section" id="contact" aria-labelledby="contact-title">
      <div className="container contact-layout">
        <div className="contact-intro">
          <h2 id="contact-title">Discuss a property.</h2>
          <p>Choose an option to start an email to me, or reach me directly.</p>
        </div>
        <div className="contact-options">
          {options.map((option) => (
            <article className="contact-option" key={option.title}>
              <p className="contact-audience">{option.audience}</p>
              <h3><a href={option.email}>{option.title}<span className="arrow northeast" aria-hidden="true" /></a></h3>
              <p className="contact-description">{option.description}</p>
            </article>
          ))}
        </div>
        <div className="contact-direct">
          <a href={inquiryEmail("Twin Cities property inquiry")}>{emailAddress}</a>
          <a href="tel:+16514085082">651-408-5082</a>
        </div>
      </div>
    </section>
  );
}

import { emailAddress, inquiryEmail, ownerInquiry, ownerInquiryEs, tenantInquiry, tenantInquiryEs } from "../data/brokerageContact";
import type { Language } from "../language";

const options = { en: [
  {
    id: "owner-contact",
    title: "Evaluate a property",
    audience: "Owners & investors",
    description: "Send the address or listing and the decision you’re weighing.",
    email: ownerInquiry,
  },
  {
    id: "tenant-contact",
    title: "Find a space",
    audience: "Tenants & operators",
    description: "Tell me where you want to be, how much space you need, and when you want to move in.",
    email: tenantInquiry,
  },
], es: [
  {
    id: "owner-contact",
    title: "Evaluar una propiedad",
    audience: "Propietarios e inversionistas",
    description: "Envíame la dirección o el enlace al anuncio y cuéntame qué decisión estás considerando.",
    email: ownerInquiryEs,
  },
  {
    id: "tenant-contact",
    title: "Buscar un local",
    audience: "Inquilinos y negocios",
    description: "Cuéntame qué zona te interesa, cuánto espacio necesitas y cuándo te gustaría ocupar el local.",
    email: tenantInquiryEs,
  },
] };

export default function BrokerageContact({ lang = "en" }: { lang?: Language }) {
  const spanish = lang === "es";
  return (
    <section className="contact-section" id="contact" aria-labelledby="contact-title">
      <div className="container contact-layout">
        <div className="contact-intro">
          <h2 id="contact-title">{spanish ? "Hablemos de tu propiedad." : "Discuss a property."}</h2>
          <p>{spanish ? "Elige una opción para escribirme por correo o usa mis datos de contacto." : "Choose an option to start an email to me, or reach me directly."}</p>
        </div>
        <div className="contact-options">
          {options[lang].map((option) => (
            <article className="contact-option" key={option.id} id={option.id}>
              <p className="contact-audience">{option.audience}</p>
              <h3><a href={option.email}>{option.title}<span className="arrow northeast" aria-hidden="true" /></a></h3>
              <p className="contact-description">{option.description}</p>
            </article>
          ))}
        </div>
        <div className="contact-direct">
          <a href={inquiryEmail(spanish ? "Consulta sobre una propiedad en las Ciudades Gemelas" : "Twin Cities property inquiry")}>{emailAddress}</a>
          <a href="tel:+16514085082">651-408-5082</a>
        </div>
      </div>
    </section>
  );
}

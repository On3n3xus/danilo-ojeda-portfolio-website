import { useEffect, useRef, useState, type FormEvent } from "react";
import { emailAddress, inquiryBody, inquiryEmail } from "../data/brokerageContact";
import { pageHref, type Language } from "../language";
import "./brokerage-contact.css";

const intents = ["buyer", "seller", "landlord", "tenant"] as const;
type Intent = typeof intents[number];

const options = {
  en: {
    buyer: {
      label: "Buy",
      subject: "Buying commercial property",
      intro: "I’m looking to buy a commercial property.",
      location: "Preferred area",
      use: "Property type or intended use",
      size: "Target size (SF)",
      budget: "Purchase budget",
    },
    seller: {
      label: "Sell",
      subject: "Selling commercial property",
      intro: "I’d like to discuss selling my property.",
      location: "Property address or link",
      use: "Current use or occupancy",
      size: "Property size (SF)",
      budget: "Asking price",
    },
    landlord: {
      label: "Lease out",
      subject: "Finding a commercial tenant",
      intro: "I’d like help finding a tenant for my space.",
      location: "Property address or link",
      use: "Type of space available",
      size: "Available area (SF)",
      budget: "Asking rent and expenses",
    },
    tenant: {
      label: "Rent space",
      subject: "Finding commercial space to rent",
      intro: "I’m looking to rent commercial space for my business.",
      location: "Preferred area",
      use: "Business or intended use",
      size: "Space needed (SF)",
      budget: "Monthly rent budget",
    },
  },
  es: {
    buyer: {
      label: "Comprar",
      subject: "Compra de un inmueble comercial",
      intro: "Busco un inmueble comercial para comprar.",
      location: "Zona de preferencia",
      use: "Tipo de inmueble o uso previsto",
      size: "Superficie deseada (pies²)",
      budget: "Presupuesto de compra",
    },
    seller: {
      label: "Vender",
      subject: "Venta de un inmueble comercial",
      intro: "Quisiera hablar sobre la venta de mi propiedad.",
      location: "Dirección o enlace del inmueble",
      use: "Uso u ocupación actual",
      size: "Superficie del inmueble (pies²)",
      budget: "Precio de venta",
    },
    landlord: {
      label: "Dar en alquiler",
      subject: "Búsqueda de un inquilino comercial",
      intro: "Busco un inquilino para mi local.",
      location: "Dirección o enlace del inmueble",
      use: "Tipo de espacio disponible",
      size: "Superficie disponible (pies²)",
      budget: "Renta solicitada y gastos",
    },
    tenant: {
      label: "Buscar local",
      subject: "Búsqueda de un local en alquiler",
      intro: "Busco un local comercial en alquiler para mi negocio.",
      location: "Zona de preferencia",
      use: "Negocio o uso previsto",
      size: "Superficie necesaria (pies²)",
      budget: "Presupuesto de renta mensual",
    },
  },
};

function intentFromHash() {
  if (window.location.hash === "#owner-contact") return "seller";
  return intents.find(intent => window.location.hash === `#${intent}-contact`);
}

function ContactDetails({ lang, mobile = false }: { lang: Language; mobile?: boolean }) {
  const es = lang === "es";
  const subject = es ? "Consulta sobre una propiedad en las Ciudades Gemelas" : "Twin Cities property inquiry";
  return <>
    <a href="tel:+16514085082">
      <svg aria-hidden="true" viewBox="0 0 24 24">
        <path d="M5 3h3l2 5-2.5 2.5a15 15 0 0 0 6 6L16 14l5 2v3c0 1.2-1 2.1-2.2 2C10.7 20 4 13.3 3 5.2 2.9 4 3.8 3 5 3Z" />
      </svg>
      {mobile ? (es ? "Llamar" : "Call") : "651-408-5082"}
    </a>
    <a href={inquiryEmail(subject)}>
      <svg aria-hidden="true" viewBox="0 0 24 24">
        <rect x="2" y="5" width="20" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </svg>
      {mobile ? (es ? "Correo" : "Email") : emailAddress}
    </a>
  </>;
}

export function MobileContactBar({ lang }: { lang: Language }) {
  const es = lang === "es";
  return (
    <nav className="mobile-contact-bar" aria-label={es ? "Contactar a Danilo" : "Contact Danilo"}>
      <ContactDetails lang={lang} mobile />
      <a href={pageHref("/", lang) + "#contact"}>
        {es ? "Consultar" : "Inquire"} <span className="arrow northeast" aria-hidden="true" />
      </a>
    </nav>
  );
}

type Draft = { subject: string; body: string; href: string };

function InquiryReview({ draft, lang, onEdit }: { draft: Draft; lang: Language; onEdit: () => void }) {
  const es = lang === "es";
  const heading = useRef<HTMLHeadingElement>(null);
  const message = useRef<HTMLPreElement>(null);
  const status = useRef<HTMLParagraphElement>(null);
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
    heading.current?.scrollIntoView({ block: "start" });
  }, []);

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(draft.body);
      setFeedback(es ? "Mensaje copiado." : "Message copied.");
    } catch {
      if (message.current) window.getSelection()?.selectAllChildren(message.current);
      setFeedback(es ? "Copia el texto seleccionado." : "Copy the selected text manually.");
    }
    requestAnimationFrame(() => status.current?.scrollIntoView({ block: "nearest" }));
  }

  return (
    <div className="inquiry-review">
      <h3 tabIndex={-1} ref={heading}>{es ? "Revisa tu consulta" : "Review your inquiry"}</h3>
      <p>{es ? "Abre el borrador en tu aplicación de correo para enviarlo." : "Open the draft in your email app to send it."}</p>
      <div className="inquiry-message">
        <p>{emailAddress}</p>
        <strong>{draft.subject}</strong>
        <pre ref={message}>{draft.body}</pre>
      </div>
      <div className="inquiry-actions">
        <a className="inquiry-primary" href={draft.href}>
          {es ? "Abrir borrador" : "Open email draft"} <span className="arrow northeast" aria-hidden="true" />
        </a>
        <button type="button" onClick={copyMessage}>{es ? "Copiar mensaje" : "Copy message"}</button>
        <button type="button" onClick={onEdit}>{es ? "Editar" : "Edit details"}</button>
      </div>
      <p ref={status} role="status">{feedback}</p>
    </div>
  );
}

function InquiryForm({ lang }: { lang: Language }) {
  const es = lang === "es";
  const [intent, setIntent] = useState<Intent | null>(null);
  const [draft, setDraft] = useState<Draft | null>(null);
  const firstField = useRef<HTMLInputElement>(null);
  const selected = intent ?? "buyer";
  const labels = {
    name: es ? "Tu nombre" : "Your name",
    email: es ? "Tu correo electrónico" : "Your email",
    notes: es ? "Plazos y otros detalles" : "Timing and other details",
  };

  useEffect(() => {
    function followInquiryLink() {
      const target = intentFromHash();
      if (target) {
        setIntent(target);
        setDraft(null);
      }
    }
    setIntent(intentFromHash() ?? "buyer");
    window.addEventListener("hashchange", followInquiryLink);
    return () => window.removeEventListener("hashchange", followInquiryLink);
  }, []);

  function choose(next: Intent, choice: HTMLInputElement) {
    setIntent(next);
    // Keep deep links in sync without losing arrow-key navigation to the anchor.
    if (intentFromHash()) {
      window.location.hash = next + "-contact";
      choice.focus({ preventScroll: true });
    }
  }

  function review(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!intent) return;
    const fields = new FormData(event.currentTarget);
    const topic = options[lang][intent];
    const fieldLabels = { ...topic, ...labels };
    const lines = [topic.intro, ""];
    for (const key of ["location", "use", "size", "budget", "notes", "name", "email"] as const) {
      const value = String(fields.get(key) ?? "").trim();
      if (value) lines.push(`${fieldLabels[key]}: ${value}`);
    }
    setDraft({
      subject: topic.subject,
      body: inquiryBody(lines, lang),
      href: inquiryEmail(topic.subject, lines, lang),
    });
  }

  function edit() {
    setDraft(null);
    requestAnimationFrame(() => firstField.current?.focus());
  }

  return (
    <div className="inquiry-panel">
      <span id="owner-contact" />
      {intents.map(role => <span key={role} id={role + "-contact"} />)}
      <form className="inquiry-form" onSubmit={review} hidden={!!draft}>
        <fieldset className="inquiry-choice">
          <legend>{es ? "¿Qué quieres hacer?" : "What would you like to do?"}</legend>
          <div>
            {intents.map(role => (
              <label key={role}>
                <input type="radio" name="intent" value={role} checked={selected === role}
                  onChange={event => choose(role, event.currentTarget)} />
                <span>{options[lang][role].label}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <p className="inquiry-required">{es ? "* Campos obligatorios" : "* Required fields"}</p>
        {intents.map(role => {
          const topic = options[lang][role];
          const active = selected === role;
          return (
            <fieldset key={role} className="inquiry-grid" hidden={!active} disabled={!active} aria-label={topic.subject}>
              <label>{topic.location}&nbsp;*
                <input ref={active ? firstField : undefined} name="location" required pattern=".*\S.*" maxLength={200} />
              </label>
              <label>{topic.use}&nbsp;*<input name="use" required pattern=".*\S.*" maxLength={120} /></label>
              <label>{topic.size}<input name="size" maxLength={40} /></label>
              <label>{topic.budget}<input name="budget" maxLength={60} /></label>
            </fieldset>
          );
        })}
        <div className="inquiry-grid">
          <label>{labels.name} *<input name="name" autoComplete="name" maxLength={100} required pattern=".*\S.*" /></label>
          <label>{labels.email} *<input name="email" autoComplete="email" type="email" maxLength={254} required /></label>
          <label className="inquiry-notes">{labels.notes}<textarea name="notes" rows={2} maxLength={500} /></label>
        </div>
        <button type="submit" className="inquiry-primary" disabled={!intent}>
          {es ? "Revisar consulta" : "Review inquiry"} <span className="arrow" aria-hidden="true" />
        </button>
      </form>
      {draft && <InquiryReview draft={draft} lang={lang} onEdit={edit} />}
    </div>
  );
}

export default function BrokerageContact({ lang = "en" }: { lang?: Language }) {
  const es = lang === "es";
  return (
    <section className="brokerage-contact" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <div className="inquiry-intro">
          <h2 id="contact-title">{es ? "Hablemos de tu propiedad." : "Discuss a property."}</h2>
          <p>{es ? "Cuéntame qué necesitas. Podrás revisar tu consulta antes de enviarla desde tu correo." : "Tell me what you have in mind. You can review your inquiry before sending it from your email app."}</p>
          <div className="inquiry-direct"><ContactDetails lang={lang} /></div>
        </div>
        <InquiryForm lang={lang} />
      </div>
    </section>
  );
}

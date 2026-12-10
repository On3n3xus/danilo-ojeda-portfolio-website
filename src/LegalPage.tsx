import { useEffect, type ReactNode } from "react";
import PortfolioBrand from "./components/PortfolioBrand";
import LanguageSwitch from "./components/LanguageSwitch";
import { pageHref, type Language } from "./language";
import { legalSpanish } from "./data/legalSpanish";
import "./legal.css";

type LegalPageKind = "privacy" | "terms";

type LegalSection = {
  id: string;
  title: string;
  content: ReactNode;
};

const contactEmail = "danilo@wyngroup.com";
const emailLink = <a href={`mailto:${contactEmail}`}>{contactEmail}</a>;

const privacySections: LegalSection[] = [
  {
    id: "scope",
    title: "Scope",
    content: <p>This policy explains how Danilo Ojeda handles information when you visit daniloojeda.com, submit a matching property, or contact him by email or phone about commercial real estate.</p>,
  },
  {
    id: "information",
    title: "Information collected",
    content: <>
      <h3>When you visit</h3>
      <p>Hosting and security services may process your IP address, browser and device details, requested pages, referring page, request times, and error information.</p>
      <h3>When you contact Danilo</h3>
      <p>The matching property form asks for the property address, square footage, asking price, current occupancy, and your reply email. You can also include optional notes. When you select Send property details, the site sends those entries to a Vercel function, which uses Resend to email them to {emailLink}. Your email is included so Danilo can reply.</p>
      <p>If the site cannot confirm a submission, it keeps the entries on screen and offers to open a prefilled email. That option opens a draft in your email app for you to review and send. Other email and phone links open your email or phone app.</p>
    </>,
  },
  {
    id: "analytics",
    title: "Website analytics",
    content: <>
      <p>Vercel Web Analytics helps Danilo understand which pages people visit and how they find the site. It may collect the page URL, referrer, time of visit, browser and device details, and approximate location. Vercel describes its visitor measurement as using a short-lived identifier without third-party cookies.</p>
      <p>The site reports a successful property submission event after the email service accepts the request. The event carries no form field values. Failed attempts and emails sent through the fallback do not trigger this event. See <a href="https://vercel.com/docs/analytics/privacy-policy">Vercel’s analytics privacy documentation</a> for details.</p>
    </>,
  },
  {
    id: "uses",
    title: "How information is used",
    content: <p>Danilo uses inquiry details to review the property against client search criteria and follow up as needed. Site and analytics data help operate and secure the website, troubleshoot errors, and understand which pages and features visitors use.</p>,
  },
  {
    id: "providers",
    title: "Service providers and external links",
    content: <>
      <p>Vercel hosts the site and processes form requests and analytics. Resend handles direct form email delivery. Your email or phone provider and the recipient’s providers handle messages and calls you choose to make.</p>
      <p>If you follow a property source, photo credit, WYN Group, or social profile link, that website receives your visit. Its own privacy policy governs information you provide there.</p>
    </>,
  },
  {
    id: "sharing",
    title: "Sharing and sale",
    content: <p>Danilo does not sell personal information. Information may be shared with service providers supporting the site and communications, professional advisers where necessary, a successor in a business transfer, or authorities where required by law or necessary to protect rights and safety.</p>,
  },
  {
    id: "retention",
    title: "Retention and security",
    content: <p>Property submissions may be retained as email correspondence for the time reasonably needed to respond, follow up, resolve disputes, and meet applicable obligations. Service providers may apply separate retention periods. Keep confidential documents and sensitive personal information out of the form and introductory emails.</p>,
  },
  {
    id: "choices",
    title: "Privacy requests",
    content: <p>Depending on where you live, you may have rights to access, correct, delete, or receive a copy of personal information, or to object to or restrict certain processing. To make a request, email {emailLink}. You may be asked to verify your identity.</p>,
  },
  {
    id: "children",
    title: "Children",
    content: <p>This business portfolio is intended for adults. Danilo does not knowingly collect personal information from children under 13. If you believe a child has shared information through a contact link, email {emailLink} so it can be reviewed.</p>,
  },
  {
    id: "changes",
    title: "Updates and contact",
    content: <p>This policy may change as the site or its providers change. The effective date identifies the latest revision. Send privacy questions to {emailLink}.</p>,
  },
];

const termsSections: LegalSection[] = [
  {
    id: "acceptance",
    title: "Using this site",
    content: <p>These terms govern your use of daniloojeda.com. By using the site, you agree to these terms and the <a href="/privacy">Privacy Policy</a>.</p>,
  },
  {
    id: "purpose",
    title: "Property studies",
    content: <>
      <p>Danilo Ojeda’s portfolio explores Twin Cities commercial real estate through public records and published property materials. Each study identifies its sources, the questions being considered, and the date of the analysis.</p>
      <p>Studies are for general information. Confirm current property details, availability, financial assumptions, and legal requirements with the relevant parties before making a transaction decision. Reading a study or using a contact link does not create an agency or advisory relationship.</p>
    </>,
  },
  {
    id: "acceptable-use",
    title: "Acceptable use",
    content: <p>You may use the portfolio for lawful personal and business evaluation. Do not interfere with the site, attempt unauthorized access, overload its services, share malicious material, or use its content in a misleading way.</p>,
  },
  {
    id: "ownership",
    title: "Ownership and credits",
    content: <p>Original text and design belong to their respective owners. Property names, photographs, and third-party materials remain subject to their owners’ rights. Follow the license and attribution terms shown with credited materials. For other reuse beyond applicable law, obtain permission from the rights holder.</p>,
  },
  {
    id: "submissions",
    title: "Messages and submissions",
    content: <>
      <p>Use the matching property form to suggest a property for a client search. Provide accurate information you have permission to share. Keep confidential third-party information, credentials, and sensitive personal information out of the form and any follow-up email. You retain ownership of the materials you provide.</p>
      <p>A submission confirmation means the email service accepted the request for delivery. Submitting a property is an invitation for Danilo to review it and follow up as appropriate. It does not create a brokerage relationship or commit either party to a transaction. If the form cannot confirm delivery, you can use the prefilled email option to contact Danilo directly.</p>
    </>,
  },
  {
    id: "third-parties",
    title: "External links",
    content: <p>Property records, press coverage, brokerage websites, and social profiles are maintained by their respective owners. Their content, availability, and terms can change independently of this portfolio.</p>,
  },
  {
    id: "availability",
    title: "Availability and changes",
    content: <p>The site and these terms may be updated from time to time. Features or content may be changed or removed. Continued use after an update means you accept the revised terms.</p>,
  },
  {
    id: "disclaimers",
    title: "Disclaimers",
    content: <p>To the extent permitted by law, the site and its content are provided as available, without warranties of accuracy, availability, merchantability, fitness for a particular purpose, title, or non-infringement. Discussion of a property carries no guarantee of future performance.</p>,
  },
  {
    id: "liability",
    title: "Limitation of liability",
    content: <p>To the extent permitted by law, Danilo Ojeda will not be liable for indirect, incidental, special, consequential, exemplary, or punitive damages, lost profits, lost data, or business interruption arising from use of the site, its content, or external links. These terms preserve liability that applicable law requires.</p>,
  },
  {
    id: "law",
    title: "Governing law",
    content: <p>Minnesota law governs these terms, without regard to conflict-of-law rules. Disputes relating to the site will be brought before a state or federal court with jurisdiction in Minnesota, unless applicable law requires otherwise. If a provision is unenforceable, the remaining terms continue in effect.</p>,
  },
  {
    id: "contact",
    title: "Contact",
    content: <p>For questions about these terms or the use of portfolio materials, email {emailLink}.</p>,
  },
];

const pageContent = {
  privacy: {
    label: "Privacy Policy",
    summary: "How information is handled when you visit Danilo Ojeda’s portfolio or contact him about commercial real estate.",
    sections: privacySections,
  },
  terms: {
    label: "Terms of Use",
    summary: "The terms for using Danilo Ojeda’s commercial real estate portfolio, property studies, and contact links.",
    sections: termsSections,
  },
};

export function LegalPage({ kind, lang = "en" }: { kind: LegalPageKind; lang?: Language }) {
  const es = lang === "es";
  const page = (es ? legalSpanish : pageContent)[kind];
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

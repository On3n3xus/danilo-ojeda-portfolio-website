import { useEffect, type ReactNode } from "react";
import PortfolioBrand from "./components/PortfolioBrand";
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
    content: <p>This policy explains how Danilo Ojeda handles information when you visit daniloojeda.com or use its email and phone links to get in touch about commercial real estate.</p>,
  },
  {
    id: "information",
    title: "Information collected",
    content: <>
      <h3>When you visit</h3>
      <p>Hosting and security services may process your IP address, browser and device details, requested pages, referring page, request times, and error information.</p>
      <p>Vercel Web Analytics measures site visits and counts successful property submissions. The submission event contains no form field values.</p>
      <h3>When you contact Danilo</h3>
      <p>The matching property form collects your reply email and the property details and notes you submit. Vercel processes the form request and Resend delivers the submission by email to Danilo’s WYN Group inbox.</p>
      <p>Email links open a draft in your email app. If you send the message, your email address, message, attachments, and email delivery information reach Danilo’s WYN Group inbox. A phone link opens your phone app. If you place a call, your carrier may share your number and call details with the recipient.</p>
    </>,
  },
  {
    id: "uses",
    title: "How information is used",
    content: <p>Information is used to deliver and secure the website, troubleshoot errors, respond to the inquiry you send, and meet applicable legal obligations.</p>,
  },
  {
    id: "providers",
    title: "Service providers and external links",
    content: <>
      <p>Vercel hosts the website and handles the request data needed to deliver pages and assets. Your email or phone provider and the recipient’s providers handle messages and calls you choose to make.</p>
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
    content: <p>Information is retained for the time reasonably needed to address your request, resolve disputes, maintain site security, and meet legal obligations. Providers may apply separate retention periods. Please keep confidential documents and sensitive personal information out of introductory emails.</p>,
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
    content: <p>You are responsible for having permission to share materials you send. Keep confidential third-party information, credentials, and regulated personal data out of introductory correspondence. You retain ownership of the materials you provide.</p>,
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

export function LegalPage({ kind }: { kind: LegalPageKind }) {
  const page = pageContent[kind];
  const sectionLinks = page.sections.map(section => <a key={section.id} href={`#${section.id}`}>{section.title}</a>);

  useEffect(() => {
    const title = `${page.label} | Danilo Ojeda`;
    const url = `https://daniloojeda.com/${kind}`;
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
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const previousCanonical = canonical?.href;
    const previousTitle = document.title;
    document.title = title;
    if (canonical) canonical.href = url;

    return () => {
      document.title = previousTitle;
      if (canonical && previousCanonical) canonical.href = previousCanonical;
      previousTags.forEach(({ element, previous }) => {
        if (element && previous !== undefined) element.content = previous;
      });
    };
  }, [kind, page.label, page.summary]);

  return <div className="policy-shell">
    <a className="policy-skip" href="#policy-content">Skip to content</a>
    <header className="policy-bar">
      <div className="policy-wrap policy-nav">
        <PortfolioBrand homeHref="/" />
        <a href="/" className="policy-back"><span aria-hidden="true">← </span>Back to portfolio</a>
      </div>
    </header>
    <main id="policy-content" tabIndex={-1}>
      <div className="policy-head">
        <div className="policy-wrap">
          <h1>{page.label}</h1>
          <p>{page.summary}</p>
          <time dateTime="2026-12-08">Effective December 8, 2026</time>
        </div>
      </div>
      <div className="policy-wrap policy-columns">
        <aside className="policy-index">
          <nav className="policy-index-desktop" aria-label="On this page">
            <h2>On this page</h2>
            {sectionLinks}
          </nav>
          <details className="policy-index-mobile">
            <summary>On this page</summary>
            <nav aria-label="On this page">{sectionLinks}</nav>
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
        <PortfolioBrand homeHref="/" />
        <nav aria-label="Footer">
          <a href="/privacy" aria-current={kind === "privacy" ? "page" : undefined}>Privacy</a>
          <a href="/terms" aria-current={kind === "terms" ? "page" : undefined}>Terms</a>
          <a href={`mailto:${contactEmail}`}>Contact</a>
        </nav>
      </div>
    </footer>
  </div>;
}

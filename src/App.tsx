import { useEffect } from "react";
import AIWork from "./components/AIWork";
import { MobileContactBar } from "./components/BrokerageContact";
import BrokerageOpportunities from "./components/BrokerageOpportunities";
import LanguageSwitch from "./components/LanguageSwitch";
import PortfolioBrand from "./components/PortfolioBrand";
import PortfolioHome from "./components/PortfolioHome";
import PrimaryNavigation from "./components/PrimaryNavigation";
import { pageHref, type Language } from "./language";
import { LegalPage } from "./LegalPage";

const portfolioPages = {
  "/": PortfolioHome,
  "/opportunities": BrokerageOpportunities,
  "/ai-work": AIWork,
};

function PortfolioPage({ path, lang }: { path: keyof typeof portfolioPages; lang: Language }) {
  const PageContent = portfolioPages[path];
  const homeHref = path === "/" ? "#top" : pageHref("/", lang);
  const es = lang === "es";
  useEffect(() => {
    function followFragment() {
      let fragment = window.location.hash.slice(1);
      if (path === "/" && (fragment === "opportunities" || fragment === "ai-work")) {
        window.location.replace(pageHref("/" + fragment, lang) + window.location.search);
        return;
      }
      if (path === "/" && fragment === "asia-mall-access") {
        fragment = "asia-mall-walkthrough";
        window.history.replaceState(null, "", "#" + fragment);
      }
      const target = document.getElementById(fragment);
      if (!target) return;
      if (target.matches(".study-card")) {
        const details = target.querySelector<HTMLDetailsElement>(".study-details");
        if (details) details.open = true;
      }
      if (target instanceof HTMLDetailsElement) target.open = true;
      target.scrollIntoView({ behavior: "instant" });
    }
    followFragment();
    window.addEventListener("hashchange", followFragment);
    return () => window.removeEventListener("hashchange", followFragment);
  }, [path, lang]);

  return (
    <div className="portfolio" id="top">
      <a className="skip-link" href="#main">{es ? "Saltar al contenido" : "Skip to content"}</a>
      <header className="masthead">
        <div className="container masthead-inner">
          <PortfolioBrand homeHref={homeHref} lang={lang} />
          <PrimaryNavigation currentPath={path} lang={lang} />
        </div>
      </header>
      <main id="main" tabIndex={-1}><PageContent lang={lang} /></main>
      <footer className="site-footer">
        <div className="container footer-inner">
          <PortfolioBrand homeHref={homeHref} lang={lang} />
          <nav id="social" className="social-links" aria-label={es ? "Redes sociales" : "Social profiles"}>
            <a href="https://www.linkedin.com/in/daniloojeda/" rel="me">LinkedIn</a>
            <a href="https://www.facebook.com/dloojeda" rel="me">Facebook</a>
            <a href="https://www.instagram.com/daniloojeda_/" rel="me">Instagram</a>
            <a href="https://www.tiktok.com/@on3n3xus" rel="me">TikTok</a>
          </nav>
          <nav aria-label={es ? "Información del sitio" : "Site information"}>
            <a href={es ? "/es/images/credits.html" : "/images/credits.html"}>{es ? "Créditos de imágenes" : "Image credits"}</a>
            <a href={pageHref("/privacy", lang)}>{es ? "Privacidad" : "Privacy"}</a>
            <a href={pageHref("/terms", lang)}>{es ? "Condiciones" : "Terms"}</a>
            <LanguageSwitch path={path} lang={lang} />
          </nav>
        </div>
      </footer>
      <MobileContactBar lang={lang} />
    </div>
  );
}

export default function App({ urlPath }: { urlPath: string }) {
  const pathname = urlPath.replace(/\/+$/, "") || "/";
  const lang: Language = /^\/es(?:\/|$)/.test(pathname) ? "es" : "en";
  const path = pathname.replace(/^\/es(?=\/|$)/, "").replace(/(?:\/index)?\.html$/, "") || "/";
  if (path === "/privacy" || path === "/privacy-policy") return <LegalPage kind="privacy" lang={lang} />;
  if (path === "/terms" || path === "/terms-of-use") return <LegalPage kind="terms" lang={lang} />;
  return <PortfolioPage path={path === "/opportunities" || path === "/ai-work" ? path : "/"} lang={lang} />;
}

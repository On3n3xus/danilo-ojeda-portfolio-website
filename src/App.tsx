import { useEffect } from "react";
import PropertyStudies from "./components/PropertyStudies";
import AIWork from "./components/AIWork";
import SkylineHero from "./components/SkylineHero";
import PrimaryNavigation from "./components/PrimaryNavigation";
import BrokerageContact from "./components/BrokerageContact";
import BrokerageOpportunities, { HomepageOpportunities } from "./components/BrokerageOpportunities";
import { LegalPage } from "./LegalPage";

const portfolioPages = {
  "/": PortfolioHome,
  "/opportunities": BrokerageOpportunities,
  "/ai-work": AIWork,
};

function Brand({ homeHref }: { homeHref: string }) {
  return (
    <a className="brand" href={homeHref} aria-label="Danilo Ojeda, home">
      <img src="/brand/danilo-ojeda-on-dark.svg" alt="" width="272" height="60" />
    </a>
  );
}

function PortfolioPage({ path }: { path: keyof typeof portfolioPages }) {
  const PageContent = portfolioPages[path];
  const homeHref = path === "/" ? "#top" : "/";
  useEffect(() => {
    function followFragment() {
      const fragment = window.location.hash.slice(1);
      if (path === "/" && (fragment === "opportunities" || fragment === "ai-work")) {
        window.location.replace("/" + fragment + window.location.search);
        return;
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
  }, [path]);

  return (
    <div className="portfolio" id="top">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="masthead">
        <div className="container masthead-inner">
          <Brand homeHref={homeHref} />
          <PrimaryNavigation currentPath={path} />
        </div>
      </header>
      <main id="main" tabIndex={-1}>
        <PageContent />
      </main>
      <footer className="site-footer">
        <div className="container footer-inner">
          <div><Brand homeHref={homeHref} /><span className="footer-affiliation">WYN Group</span></div>
          <nav id="social" className="social-links" aria-label="Social profiles">
            <a href="https://www.linkedin.com/in/daniloojeda/" rel="me">LinkedIn</a>
            <a href="https://www.facebook.com/dloojeda" rel="me">Facebook</a>
            <a href="https://www.instagram.com/daniloojeda_/" rel="me">Instagram</a>
            <a href="https://www.tiktok.com/@on3n3xus" rel="me">TikTok</a>
          </nav>
          <nav aria-label="Site information">
            <a href="/images/credits.html">Image credits</a>
            <a href="/privacy">Privacy</a>
            <a href="/terms">Terms</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}

function PortfolioHome() {
  return (
    <>
        <section className="hero" aria-labelledby="hero-title">
          <SkylineHero />
          <div className="portrait-orbit" aria-hidden="true" />
          <figure className="hero-portrait">
            <picture>
              <source type="image/avif" srcSet="/danilo-headshot-320.avif 320w, /danilo-headshot-640.avif 640w, /danilo-headshot-960.avif 960w" sizes="(max-width: 620px) 68vw, 36vw" />
              <img src="/danilo-headshot-640.webp" alt="Danilo Ojeda" width="640" height="1803" fetchPriority="high" />
            </picture>
          </figure>
          <div className="container hero-content">
            <p className="hero-byline"><span aria-hidden="true" />WYN Group · Twin Cities, MN</p>
            <h1 id="hero-title"><span className="sr-only">Danilo Ojeda | Twin Cities </span><span>Commercial</span> <span>Real estate</span></h1>
            <p className="hero-deck">I evaluate Twin Cities properties for owners, investors, and businesses choosing their next space.</p>
            <div className="hero-actions">
              <a className="hero-button" href="#work">Explore property studies <span className="arrow northeast" aria-hidden="true" /></a>
              <a className="hero-secondary" href="#record">About Danilo <span className="arrow down" aria-hidden="true" /></a>
            </div>
          </div>
          <p className="portrait-credit"><span>Danilo Ojeda</span>WYN Group</p>
        </section>

        <aside className="container practice-strip" aria-labelledby="practice-title">
          <h2 id="practice-title">Property focus</h2>
          <ul>
            <li><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 10 5 4h14l2 6M3 10h18M5 10v10h14V10M8 20v-6h5v6M9 4l-1 6m7-6 1 6" /></svg>Retail &amp; industrial</li>
            <li><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 7h18v13H3zM3 11h18M9 11v9m6-9v9M6 4h12" /></svg>Neighborhood shopping centers</li>
            <li><svg aria-hidden="true" viewBox="0 0 24 24"><path d="m3 11 9-7 9 7M5 10v10h14V10M9 20v-6h6v6"/></svg>Nonprofit spaces</li>
            <li><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 21h18M5 21V3h14v18M9 7h1m4 0h1m-6 4h1m4 0h1m-5 10v-5h4v5"/></svg>Office space</li>
            <li><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 4v5a3 3 0 0 0 6 0V4M7 4v16M19 4c-3 2-4 5-4 9h4m0-9v16"/></svg>Restaurant &amp; food service</li>
            <li><svg aria-hidden="true" viewBox="0 0 24 24"><path d="m3 9 9-5 9 5-9 5zM3 13l9 5 9-5M3 17l9 5 9-5" /></svg>Redevelopment</li>
          </ul>
        </aside>

        <section className="studies-section" id="work" aria-labelledby="studies-title">
          <div className="container">
            <div className="section-intro">
              <h2 id="studies-title">Property studies</h2>
              <p>Three Twin Cities properties, each with a different question about redevelopment, storefront access, or the way customers move through a building.</p>
            </div>
            <PropertyStudies />
          </div>
        </section>

        <HomepageOpportunities />

        <section className="about-section" id="record" aria-labelledby="about-title">
          <div className="container about-layout">
            <figure className="portrait">
              <img src="/images/twin-cities-hero.webp" alt="The Mississippi River and bridges leading into downtown Minneapolis" loading="lazy" width="2080" height="920" />
              <figcaption>Minneapolis, Minnesota</figcaption>
            </figure>
            <div className="about-copy">
              <h2 id="about-title">About Danilo</h2>
              <p className="about-lead">I work in commercial real estate at WYN Group in the Twin Cities.</p>
              <p>My focus includes retail and industrial properties, neighborhood shopping centers, and redevelopment. I also look at how spaces fit specific uses, from restaurants and childcare centers to nonprofits. I start with what a property earns today, how people use it, and what it would take to make it work for the next owner or tenant.</p>
              <p>My background in technology and cybersecurity informs how I verify property information, test assumptions, and trace the numbers behind a decision back to their sources.</p>
              <a className="text-link" href="/ai-work">Explore my AI work <span className="arrow northeast" aria-hidden="true" /></a>
              <a className="text-link" href="https://www.wyngroup.com/team">Meet the WYN Group team <span className="arrow northeast" aria-hidden="true" /></a>
            </div>
          </div>
        </section>

        <BrokerageContact />
    </>
  );
}

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  if (path === "/privacy" || path === "/privacy-policy") return <LegalPage kind="privacy" />;
  if (path === "/terms" || path === "/terms-of-use") return <LegalPage kind="terms" />;
  const page = path.replace(/\.html$/, "");
  return <PortfolioPage path={page === "/opportunities" || page === "/ai-work" ? page : "/"} />;
}

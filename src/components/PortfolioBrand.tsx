export default function PortfolioBrand({ homeHref }: { homeHref: string }) {
  return (
    <div className="brand-pair">
      <a className="brand" href={homeHref} aria-label="Danilo Ojeda, home">
        <img src="/brand/danilo-ojeda-on-dark.svg" alt="" width="272" height="60" />
      </a>
      <a className="wyn-brand" href="https://www.wyngroup.com/" aria-label="WYN Group website">
        <picture>
          <source media="(max-width: 440px)" srcSet="/brand/wyn-monogram.svg" width="391" height="468" />
          <img src="/brand/wyn-group-on-dark.webp" alt="" width="580" height="152" />
        </picture>
      </a>
    </div>
  );
}

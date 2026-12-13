import { readFile, writeFile } from "node:fs/promises";
import { createServer } from "vite";

const origin = "https://daniloojeda.com";
const routes = [
  ["", "index"],
  ["/opportunities", "opportunities"],
  ["/ai-work", "ai-work"],
  ["/privacy", "privacy"],
  ["/terms", "terms"],
];

const server = await createServer({ server: { middlewareMode: true, ws: false } });
try {
  const { render, legalMetadata } = await server.ssrLoadModule("/src/prerender.tsx");
  for (const prefix of ["", "/es"]) {
    const homeTemplate = await readFile(`dist${prefix}/index.html`, "utf8");
    for (const [route, filename] of routes) {
      const file = `dist${prefix}/${filename}.html`;
      const legal = route === "/privacy" || route === "/terms";
      let html = legal ? homeTemplate : await readFile(file, "utf8");
      if (legal) {
        const { label, summary } = legalMetadata(route.slice(1), prefix ? "es" : "en");
        const title = label + " | Danilo Ojeda";
        html = html.replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
          .replace(/((?:name|property)="(?:description|og:description|twitter:description)" content=")[^"]*/g, (_match, start) => start + summary)
          .replace(/((?:name|property)="(?:og:title|twitter:title)" content=")[^"]*/g, (_match, start) => start + title)
          .replace(/((?:href|content)="https:\/\/daniloojeda\.com)(\/es|\/)(")/g,
            (_match, start, locale, quote) => start + (locale === "/es" ? "/es" : "") + route + quote);
      }
      const markup = render(prefix + route || "/");
      const marker = '<div id="root"></div>';
      if (!html.includes(marker)) throw new Error(`Missing app root in ${file}`);
      await writeFile(file, html.replace(marker, () => `<div id="root">${markup}</div>`));
    }
  }
} finally {
  await server.close();
}

const sitemapRoutes = [...routes.map(([route]) => route), "/images/credits.html"];
const urls = sitemapRoutes.flatMap(route => {
  const en = origin + (route || "/");
  const es = origin + "/es" + route;
  return [en, es].map(url => `  <url>
    <loc>${url}</loc>
    <xhtml:link rel="alternate" hreflang="en" href="${en}" />
    <xhtml:link rel="alternate" hreflang="es" href="${es}" />
  </url>`);
});
await writeFile("dist/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join("\n")}
</urlset>
`);

/**
 * Injects the server-rendered app markup into the built HTML for every page, so
 * crawlers, AI engines and no-JS visitors get the real copy without executing
 * JavaScript. Service landing pages are written to their own directories with
 * their own title, description, canonical and structured data.
 */
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const publicDir = path.join(root, "dist", "public");
const indexPath = path.join(publicDir, "index.html");
const ssrEntry = path.join(root, "dist", "ssr", "entry-server.js");

const { render } = await import(pathToFileURL(ssrEntry).href);

const SITE = "https://strategyedge.com.au";
const AREA_SERVED = [
  { "@type": "City", name: "Sydney" },
  { "@type": "State", name: "New South Wales" },
  { "@type": "Country", name: "Australia" },
];

function breadcrumb(name, url) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
      { "@type": "ListItem", position: 2, name, item: url },
    ],
  };
}

const pages = [
  { path: "/", out: "index.html" },
  {
    path: "/interim-executive-advisory",
    out: "interim-executive-advisory/index.html",
    title: "Interim Executive & COO Advisory | StrategyEdge",
    description:
      "Interim COO, strategy and transformation leadership for organisations in transition. Experienced operating leadership in Sydney and across Australia, from a short diagnostic to a full turnaround.",
    canonical: `${SITE}/interim-executive-advisory/`,
    schema: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        "@id": `${SITE}/interim-executive-advisory/#service`,
        name: "Interim Executive Advisory",
        serviceType: "Interim executive and operating leadership",
        description:
          "Interim COO, CSO and MD-level leadership for organisations in transition, working alongside the existing executive team.",
        provider: { "@id": `${SITE}/#organization` },
        areaServed: AREA_SERVED,
        url: `${SITE}/interim-executive-advisory/`,
      },
      breadcrumb("Interim Executive Advisory", `${SITE}/interim-executive-advisory/`),
    ],
  },
  {
    path: "/mergers-acquisitions",
    out: "mergers-acquisitions/index.html",
    title: "M&A Advisory & Integration | StrategyEdge",
    description:
      "Target screening, commercial due diligence and post-acquisition integration for corporate and private equity acquirers. 50+ transactions and 40+ market reviews delivered.",
    canonical: `${SITE}/mergers-acquisitions/`,
    schema: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        "@id": `${SITE}/mergers-acquisitions/#service`,
        name: "M&A Advisory and Integration",
        serviceType: "Mergers and acquisitions advisory",
        description:
          "Target screening, commercial due diligence, deal support and post-acquisition integration for corporate and private equity acquirers.",
        provider: { "@id": `${SITE}/#organization` },
        areaServed: AREA_SERVED,
        url: `${SITE}/mergers-acquisitions/`,
      },
      breadcrumb("M&A Advisory & Integration", `${SITE}/mergers-acquisitions/`),
    ],
  },
  {
    path: "/corporate-strategy",
    out: "corporate-strategy/index.html",
    title: "Corporate Strategy & Advisory | StrategyEdge",
    description:
      "Corporate strategy development and review for CEOs and boards: where to compete, what to fund and what to stop. Independent advisory in Sydney.",
    canonical: `${SITE}/corporate-strategy/`,
    schema: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        "@id": `${SITE}/corporate-strategy/#service`,
        name: "Corporate Strategy",
        serviceType: "Corporate strategy development and review",
        description:
          "Strategy development and review for CEOs, boards and executive teams, from a four-week review to the portfolio and operating model that keep it in use.",
        provider: { "@id": `${SITE}/#organization` },
        areaServed: AREA_SERVED,
        url: `${SITE}/corporate-strategy/`,
      },
      breadcrumb("Corporate Strategy", `${SITE}/corporate-strategy/`),
    ],
  },
  {
    path: "/market-reviews-due-diligence",
    out: "market-reviews-due-diligence/index.html",
    title: "Market Reviews & Commercial Due Diligence | StrategyEdge",
    description:
      "Market reviews and commercial due diligence for corporate and private equity clients, written to a decision and delivered to the deal timeline.",
    canonical: `${SITE}/market-reviews-due-diligence/`,
    schema: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        "@id": `${SITE}/market-reviews-due-diligence/#service`,
        name: "Market Reviews and Due Diligence",
        serviceType: "Market review and commercial due diligence",
        description:
          "Market reviews and commercial due diligence for corporate and private equity clients, testing customers, competitors, pricing and unit economics.",
        provider: { "@id": `${SITE}/#organization` },
        areaServed: AREA_SERVED,
        url: `${SITE}/market-reviews-due-diligence/`,
      },
      breadcrumb("Market Reviews & Due Diligence", `${SITE}/market-reviews-due-diligence/`),
    ],
  },
  {
    path: "/business-transformation",
    out: "business-transformation/index.html",
    title: "Business Transformation & Programme Delivery | StrategyEdge",
    description:
      "Transformation programme design and delivery for organisations changing cost, capability or operating model, with someone accountable for the numbers.",
    canonical: `${SITE}/business-transformation/`,
    schema: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        "@id": `${SITE}/business-transformation/#service`,
        name: "Business Transformation",
        serviceType: "Transformation programme design and delivery",
        description:
          "Programme design and delivery for organisations that need to change cost, capability or operating model, from diagnostic to delivery.",
        provider: { "@id": `${SITE}/#organization` },
        areaServed: AREA_SERVED,
        url: `${SITE}/business-transformation/`,
      },
      breadcrumb("Business Transformation", `${SITE}/business-transformation/`),
    ],
  },
  {
    path: "/growth-innovation",
    out: "growth-innovation/index.html",
    title: "Growth Strategy & Market Entry | StrategyEdge",
    description:
      "Growth strategy, new market entry and strategic partnerships for organisations that need a next source of revenue and a credible path to it.",
    canonical: `${SITE}/growth-innovation/`,
    schema: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        "@id": `${SITE}/growth-innovation/#service`,
        name: "Growth and Innovation",
        serviceType: "Growth strategy, market entry and partnerships",
        description:
          "Growth strategy, new market entry and strategic partnerships, tested against customer demand, economics and organisational capability.",
        provider: { "@id": `${SITE}/#organization` },
        areaServed: AREA_SERVED,
        url: `${SITE}/growth-innovation/`,
      },
      breadcrumb("Growth & Innovation", `${SITE}/growth-innovation/`),
    ],
  },
];

const template = fs.readFileSync(indexPath, "utf-8");
const marker = '<div id="root"></div>';

if (!template.includes(marker)) {
  throw new Error(`Could not find ${marker} in ${indexPath}`);
}

function applyHead(html, page) {
  if (!page.title) return html;

  let out = html;
  out = out.replace(/<title>[^<]*<\/title>/, () => `<title>${page.title}</title>`);
  out = out.replace(/(<meta name="description" content=")[^"]*(")/, (_m, a, b) => `${a}${page.description}${b}`);
  out = out.replace(/(<link rel="canonical" href=")[^"]*(")/, (_m, a, b) => `${a}${page.canonical}${b}`);
  out = out.replace(/(<meta property="og:title" content=")[^"]*(")/, (_m, a, b) => `${a}${page.title}${b}`);
  out = out.replace(/(<meta property="og:description" content=")[^"]*(")/, (_m, a, b) => `${a}${page.description}${b}`);
  out = out.replace(/(<meta property="og:url" content=")[^"]*(")/, (_m, a, b) => `${a}${page.canonical}${b}`);
  out = out.replace(/(<meta name="twitter:title" content=")[^"]*(")/, (_m, a, b) => `${a}${page.title}${b}`);
  out = out.replace(/(<meta name="twitter:description" content=")[^"]*(")/, (_m, a, b) => `${a}${page.description}${b}`);

  const jsonLd = `    <script type="application/ld+json">\n    ${JSON.stringify(page.schema, null, 2)}\n    </script>\n  `;
  return out.replace("</head>", () => `${jsonLd}</head>`);
}

for (const page of pages) {
  const markup = render(page.path);

  if (!markup || markup.length < 1000) {
    throw new Error(`Prerender produced suspiciously little markup for ${page.path} (${markup?.length ?? 0} chars)`);
  }

  const html = applyHead(template.replace(marker, () => `<div id="root">${markup}</div>`), page);
  const outPath = path.join(publicDir, page.out);

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, html, "utf-8");

  const headings = (markup.match(/<h[1-3][\s>]/g) || []).length;
  const text = markup.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  console.log(
    `prerendered ${page.out}: ${markup.length.toLocaleString()} chars, ${headings} headings, ${text.length.toLocaleString()} chars of text`
  );
}

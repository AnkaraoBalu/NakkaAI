// After `vite build`: renders the public pages to static HTML (real content and
// per-page <head>), writes 404.html and sitemap.xml. Crawlers that don't run
// JavaScript then see the same page people do. The browser app still takes over
// as before (createRoot replaces the prerendered markup).
import { readFile, writeFile, rm, mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { build } from "vite";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const ssrOut = path.join(root, "node_modules/.prerender");

await build({
  root,
  logLevel: "warn",
  build: { ssr: "src/prerender/entry.tsx", outDir: ssrOut, emptyOutDir: true },
});
const { render, PAGES, ALL_PUBLIC_PAGES, ogImageFor, SITE_URL, SITE_NAME } = await import(
  path.join(ssrOut, "entry.js")
);

const shell = await readFile(path.join(dist, "index.html"), "utf8");
// Signed-in app routes are rewritten to /app (see public/_redirects).
await writeFile(path.join(dist, "app.html"), shell);
const esc = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function jsonLd(page) {
  const data = [...(page.jsonLd ?? [])];
  if (page.breadcrumbs?.length) {
    data.push({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: page.breadcrumbs.map((crumb, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: crumb.name,
        item: SITE_URL + crumb.path,
      })),
    });
  }
  return data;
}

function head(page, noindex) {
  const tags = [
    `<title>${esc(page.title)}</title>`,
    `<meta name="description" content="${esc(page.description)}" />`,
    `<meta name="robots" content="${noindex ? "noindex" : "index, follow"}" />`,
    `<meta property="og:type" content="${page.path.startsWith("/blog/") && !page.path.startsWith("/blog/category/") ? "article" : "website"}" />`,
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:title" content="${esc(page.title)}" />`,
    `<meta property="og:description" content="${esc(page.description)}" />`,
    `<meta property="og:image" content="${ogImageFor(page)}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:image" content="${ogImageFor(page)}" />`,
  ];
  if (page.canonicalPath) {
    const url = SITE_URL + page.canonicalPath;
    tags.push(`<link rel="canonical" href="${url}" />`, `<meta property="og:url" content="${url}" />`);
  }
  for (const data of jsonLd(page)) {
    tags.push(`<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`);
  }
  return tags.join("\n    ");
}

function pageHtml(page, url, noindex = false) {
  const html = shell
    .replace(/<title>[\s\S]*?<\/title>/, "")
    .replace(/<meta\s+name="description"[\s\S]*?\/>/, "")
    .replace("</head>", `  ${head(page, noindex)}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${render(url)}</div>`);
  if (!html.includes(page.title) || html.includes('<div id="root"></div>')) {
    throw new Error(`Prerender failed for ${url}`);
  }
  return html;
}

// Cloudflare Pages serves product.html at /product and blog/x.html at /blog/x.
const routes = ALL_PUBLIC_PAGES;
for (const page of routes) {
  const file = path.join(dist, `${page.path.slice(1)}.html`);
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, pageHtml(page, page.path, !page.canonicalPath));
}
// With a 404.html present, unknown URLs get a real 404 status.
await writeFile(path.join(dist, "404.html"), pageHtml(PAGES.notFound, "/this-page-does-not-exist", true));

const today = new Date().toISOString().slice(0, 10);
const urls = ALL_PUBLIC_PAGES
  .filter((p) => p.canonicalPath === p.path)
  .map(
    (p) =>
      `  <url>\n    <loc>${SITE_URL}${p.path}</loc>\n    <lastmod>${p.lastmod ?? today}</lastmod>\n` +
      `    <changefreq>${p.changefreq}</changefreq>\n    <priority>${p.priority.toFixed(1)}</priority>\n  </url>`,
  );
await writeFile(
  path.join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`,
);

await rm(ssrOut, { recursive: true, force: true });
console.log(`prerendered ${routes.length} pages, 404.html, sitemap.xml (${urls.length} URLs)`);

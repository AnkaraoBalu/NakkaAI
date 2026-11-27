import { SITE_URL } from "./pages";

interface PageMeta {
  title: string;
  description: string;
  // Path of the one URL search engines should index for this page, e.g. "/product".
  canonicalPath?: string;
  // true for pages that must not be indexed (e.g. "Page not found").
  noindex?: boolean;
}

function upsert(selector: string, create: () => HTMLElement, attr: string, value: string) {
  let el = document.head.querySelector<HTMLElement>(selector);
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

function meta(key: "name" | "property", name: string) {
  return () => {
    const el = document.createElement("meta");
    el.setAttribute(key, name);
    return el;
  };
}

// Sets the page's title, description, canonical URL and social tags in <head>.
export function setPageMeta({ title, description, canonicalPath, noindex }: PageMeta) {
  document.title = title;
  upsert('meta[name="description"]', meta("name", "description"), "content", description);
  upsert('meta[property="og:title"]', meta("property", "og:title"), "content", title);
  upsert('meta[property="og:description"]', meta("property", "og:description"), "content", description);
  upsert('meta[name="robots"]', meta("name", "robots"), "content", noindex ? "noindex" : "index, follow");

  const canonical = document.head.querySelector('link[rel="canonical"]');
  const ogUrl = document.head.querySelector('meta[property="og:url"]');
  if (canonicalPath) {
    const url = `${SITE_URL}${canonicalPath}`;
    upsert('link[rel="canonical"]', () => Object.assign(document.createElement("link"), { rel: "canonical" }), "href", url);
    upsert('meta[property="og:url"]', meta("property", "og:url"), "content", url);
  } else {
    canonical?.remove();
    ogUrl?.remove();
  }
}

// One place for every public page's SEO data. Used by the pages at runtime,
// by the build-time prerender and by the generated sitemap.xml.
import { LANDING_PAGES } from "../content/landing";
import { BLOG_CATEGORIES, BLOG_POSTS } from "../content/blog";
import type { Faq } from "../content/types";

export const SITE_URL = "https://nakka.in";
export const SITE_NAME = "Nakka";
export const OG_IMAGE = `${SITE_URL}/logo3.png`;

// Social share image for a page: one PNG per indexable URL in public/og/
// (made by scripts/generate-og-images.py), the default one for the rest.
export function ogImageFor(page: PublicPage): string {
  if (!page.canonicalPath) return OG_IMAGE;
  const slug = page.canonicalPath.slice(1).replace(/\//g, "-");
  return `${SITE_URL}/og/${slug}.png`;
}

export interface Crumb {
  name: string;
  path: string;
}

export interface PublicPage {
  path: string; // URL this page is served at
  title: string;
  description: string;
  h1?: string;
  canonicalPath?: string; // the one URL to index; omitted = don't index
  changefreq?: "weekly" | "monthly" | "yearly";
  priority?: number;
  lastmod?: string;
  breadcrumbs?: Crumb[];
  jsonLd?: object[];
}

const PRODUCT_DESCRIPTION =
  "Nakka is an AI coding agent built into VS Code. Understand your codebase, write and modify code, debug problems, and ship faster — with your own model.";

export const PAGES = {
  product: {
    path: "/product",
    title: "Nakka — AI Coding Agent for VS Code",
    description: PRODUCT_DESCRIPTION,
    canonicalPath: "/product",
    changefreq: "weekly",
    priority: 1.0,
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: SITE_NAME,
        applicationCategory: "DeveloperApplication",
        operatingSystem: "Windows, macOS, Linux (Visual Studio Code)",
        description: PRODUCT_DESCRIPTION,
        url: `${SITE_URL}/product`,
        image: OG_IMAGE,
        offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
      },
      {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: "Nakka AI",
        url: SITE_URL,
        logo: OG_IMAGE,
      },
    ],
  },
  // Same page as /product (it scrolls to the pricing section), so it points at /product.
  pricing: {
    path: "/pricing",
    title: "Nakka — AI Coding Agent for VS Code",
    description: PRODUCT_DESCRIPTION,
    canonicalPath: "/product",
  },
  privacy: {
    path: "/privacy",
    title: "Privacy Policy | Nakka",
    description:
      "How Nakka collects, uses and protects your data when you use the Nakka AI coding agent and website.",
    canonicalPath: "/privacy",
    changefreq: "yearly",
    priority: 0.3,
  },
  terms: {
    path: "/terms",
    title: "Terms of Service | Nakka",
    description:
      "The terms that govern your use of Nakka, the AI coding agent for VS Code, including plans, billing and acceptable use.",
    canonicalPath: "/terms",
    changefreq: "yearly",
    priority: 0.3,
  },
  blog: {
    path: "/blog",
    title: "Nakka Blog — AI Coding Guides, Comparisons and Tutorials",
    description:
      "Guides, tutorials and honest comparisons for coding with AI agents in VS Code, from the Nakka team.",
    h1: "Nakka Blog",
    canonicalPath: "/blog",
    changefreq: "weekly",
    priority: 0.7,
    breadcrumbs: [
      { name: "Home", path: "/product" },
      { name: "Blog", path: "/blog" },
    ],
  },
  notFound: {
    path: "/404",
    title: "Page not found | Nakka",
    description: "This page doesn't exist on Nakka.",
  },
} satisfies Record<string, PublicPage>;

const HOME: Crumb = { name: "Home", path: "/product" };

function faqSchema(faq: Faq[] | undefined): object[] {
  if (!faq?.length) return [];
  return [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faq.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ];
}

export const LANDING_SEO: PublicPage[] = LANDING_PAGES.map((page) => ({
  path: page.path,
  title: page.title,
  description: page.description,
  h1: page.h1,
  canonicalPath: page.path,
  changefreq: "monthly",
  priority: 0.8,
  breadcrumbs: [HOME, { name: page.h1, path: page.path }],
  jsonLd: faqSchema(page.faq),
}));

export const BLOG_POST_SEO: PublicPage[] = BLOG_POSTS.map((post) => {
  const category = BLOG_CATEGORIES.find((c) => c.slug === post.category);
  const path = `/blog/${post.slug}`;
  return {
    path,
    title: `${post.title} | Nakka Blog`,
    description: post.description,
    h1: post.title,
    canonicalPath: path,
    changefreq: "monthly",
    priority: 0.6,
    lastmod: post.updated ?? post.published,
    breadcrumbs: [
      HOME,
      { name: "Blog", path: "/blog" },
      ...(category ? [{ name: category.name, path: `/blog/category/${category.slug}` }] : []),
      { name: post.title, path },
    ],
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: post.title,
        description: post.description,
        datePublished: post.published,
        dateModified: post.updated ?? post.published,
        author: { "@type": "Organization", name: post.author },
        publisher: { "@type": "Organization", name: "Nakka AI", logo: { "@type": "ImageObject", url: OG_IMAGE } },
        mainEntityOfPage: `${SITE_URL}${path}`,
        image: OG_IMAGE,
      },
    ],
  };
});

// Categories without posts are still reachable but not indexed (thin pages).
export const BLOG_CATEGORY_SEO: PublicPage[] = BLOG_CATEGORIES.map((category) => {
  const path = `/blog/category/${category.slug}`;
  const hasPosts = BLOG_POSTS.some((post) => post.category === category.slug);
  return {
    path,
    title: `${category.name} — Nakka Blog`,
    description: category.description,
    h1: category.name,
    canonicalPath: hasPosts ? path : undefined,
    changefreq: "weekly",
    priority: 0.5,
    breadcrumbs: [HOME, { name: "Blog", path: "/blog" }, { name: category.name, path }],
  };
});

// Every public page, in sitemap order.
export const ALL_PUBLIC_PAGES: PublicPage[] = [
  PAGES.product,
  PAGES.pricing,
  ...LANDING_SEO,
  PAGES.blog,
  ...BLOG_CATEGORY_SEO,
  ...BLOG_POST_SEO,
  PAGES.privacy,
  PAGES.terms,
];

export function findPage(path: string): PublicPage | undefined {
  return ALL_PUBLIC_PAGES.find((page) => page.path === path);
}

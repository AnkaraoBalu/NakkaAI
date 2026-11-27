// Marketing text is plain data: pages render it, prerender and sitemap read it.
// Inline links in text use [label](/path).
export type Block =
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "code"; text: string }
  | { type: "table"; head: string[]; rows: string[][] };

export interface Faq {
  q: string;
  a: string;
}

export interface LandingContent {
  path: string;
  title: string; // <title>
  description: string;
  h1: string;
  intro: string;
  blocks: Block[];
  faq?: Faq[];
  related: string[]; // paths of related pages
}

export interface BlogCategory {
  slug: string;
  name: string;
  description: string;
  icon: string; // Material Symbols name, shown on cards and post covers
}

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  category: string; // BlogCategory slug
  author: string;
  published: string; // YYYY-MM-DD
  updated?: string;
  blocks: Block[];
  related: string[];
}

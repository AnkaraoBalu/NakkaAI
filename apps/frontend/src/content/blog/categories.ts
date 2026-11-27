import type { BlogCategory } from "../types";

export const BLOG_CATEGORIES: BlogCategory[] = [
  { slug: "ai-coding-tools", icon: "smart_toy", name: "AI Coding Tools", description: "The best AI coding tools and how to choose between them." },
  { slug: "tutorials", icon: "school", name: "Tutorials", description: "Step-by-step guides for coding with an AI agent." },
  { slug: "comparisons", icon: "compare_arrows", name: "Comparisons", description: "Side-by-side comparisons of AI coding tools." },
  { slug: "alternatives", icon: "swap_horiz", name: "Alternatives", description: "Alternatives to popular coding tools and when to switch." },
  { slug: "ai-models", icon: "neurology", name: "AI Models", description: "OpenAI, Claude, Ollama and other models for coding." },
  { slug: "programming", icon: "code", name: "Programming", description: "Python, JavaScript and TypeScript, with AI in the loop." },
  { slug: "developer-productivity", icon: "bolt", name: "Developer Productivity", description: "Automate the boring parts of coding." },
  { slug: "pricing-guides", icon: "payments", name: "Pricing Guides", description: "What AI coding really costs, and how to keep it low." },
];

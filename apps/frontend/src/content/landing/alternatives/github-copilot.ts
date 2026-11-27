import type { LandingContent } from "../../types";

export const githubCopilot: LandingContent = {
  path: "/alternatives/github-copilot",
  title: "GitHub Copilot Alternative for VS Code | Nakka",
  description:
    "Looking for a GitHub Copilot alternative? Nakka is an AI coding agent for VS Code with codebase-wide edits, terminal commands, BYOK, local models and INR pricing.",
  h1: "A GitHub Copilot alternative for VS Code",
  intro:
    "GitHub Copilot is the best-known AI assistant in VS Code. Nakka focuses on agent work: reading your whole project, editing many files, and running commands to check its work.",
  blocks: [
    { type: "h2", text: "Nakka vs GitHub Copilot" },
    {
      type: "table",
      head: ["", "Nakka", "GitHub Copilot"],
      rows: [
        ["Built around", "An agent for multi-step tasks across your codebase", "Inline suggestions as you type, plus chat and agent features"],
        ["Account", "A Nakka account; no GitHub account needed", "A GitHub account and Copilot plan"],
        ["Models", "Choose providers, [your own key](/byok) or [local models](/local-ai)", "See GitHub for current options"],
        ["Pricing", "[Free plan](/free-ai-coding-assistant); Pro in Indian rupees", "See GitHub for current pricing"],
      ],
    },
    { type: "h2", text: "Choose Nakka if" },
    {
      type: "ul",
      items: [
        "You want an agent for whole tasks, not only suggestions as you type.",
        "You want BYOK or local models.",
        "You prefer INR billing.",
      ],
    },
    { type: "h2", text: "Choose Copilot if" },
    {
      type: "ul",
      items: [
        "Your company already provides Copilot through GitHub.",
        "You mainly want inline completions while typing.",
      ],
    },
    { type: "p", text: "You can also run both: many developers keep inline completions and use Nakka for larger tasks like [debugging](/ai-code-debugger)." },
  ],
  faq: [
    { q: "Can I use Nakka alongside Copilot?", a: "Yes. They are separate VS Code extensions." },
  ],
  related: ["/alternatives/cursor", "/alternatives/claude-code", "/free-ai-coding-assistant", "/blog/best-ai-coding-agents-for-vs-code"],
};

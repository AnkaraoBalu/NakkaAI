import type { LandingContent } from "../../types";

export const claudeCode: LandingContent = {
  path: "/alternatives/claude-code",
  title: "Claude Code Alternative for VS Code | Nakka",
  description:
    "Nakka is a Claude Code alternative built for VS Code: use Claude, OpenAI, Gemini or local models in one agent, with a free plan and INR pricing.",
  h1: "A Claude Code alternative built for VS Code",
  intro:
    "Claude Code is Anthropic's agentic coding tool and works best with Anthropic's own models. Nakka is a VS Code-first agent that lets you choose between several model providers.",
  blocks: [
    { type: "h2", text: "How they differ" },
    {
      type: "table",
      head: ["", "Nakka", "Claude Code"],
      rows: [
        ["Where you work", "Inside the VS Code editor", "Terminal-first, with editor integrations"],
        ["Models", "[Claude](/integrations/claude), [OpenAI](/integrations/openai), Gemini, xAI or [local models](/local-ai)", "Anthropic's Claude models"],
        ["Billing", "[Free plan](/free-ai-coding-assistant), Pro in INR, or [your own key](/byok)", "See Anthropic for current plans"],
      ],
    },
    { type: "h2", text: "Choose Nakka if" },
    {
      type: "ul",
      items: [
        "You want to switch models per task without switching tools.",
        "You work mostly inside VS Code.",
        "You want INR pricing or local models.",
      ],
    },
    { type: "h2", text: "Choose Claude Code if" },
    {
      type: "ul",
      items: [
        "You only want Anthropic models and Anthropic's own tooling.",
        "You already have a Claude subscription that includes it.",
      ],
    },
  ],
  faq: [
    { q: "Can I use Claude models in Nakka?", a: "Yes — through Nakka plans or your own Anthropic API key." },
  ],
  related: ["/integrations/claude", "/alternatives/cursor", "/alternatives/github-copilot", "/byok"],
};

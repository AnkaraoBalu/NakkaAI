import type { LandingContent } from "../types";

export const freeAiCodingAssistant: LandingContent = {
  path: "/free-ai-coding-assistant",
  title: "Free AI Coding Assistant for VS Code | Nakka",
  description:
    "Start with Nakka's free plan: an AI coding assistant inside VS Code that reads your codebase, edits files and runs commands. No card needed.",
  h1: "A free AI coding assistant for VS Code",
  intro:
    "Nakka has a free plan so you can try a real coding agent on your own project before paying anything. Install the extension, sign up, and start asking it to read, explain and change your code.",
  blocks: [
    { type: "h2", text: "What the free plan gives you" },
    {
      type: "ul",
      items: [
        "The Nakka agent inside VS Code: chat, codebase search and multi-file edits.",
        "A monthly usage allowance that is enough to see what it can do on a real project.",
        "No credit card to sign up.",
        "Upgrade to Pro only when you need a larger allowance — see [pricing](/product).",
      ],
    },
    { type: "h2", text: "Free, without giving up control" },
    {
      type: "p",
      text: "Every change Nakka proposes shows up as a normal edit in your editor, so you review it like any other diff. If you already pay for a model provider, you can also [bring your own API key](/byok), or run models on your own machine with [local AI](/local-ai).",
    },
    { type: "h2", text: "Good first tasks to try" },
    {
      type: "ul",
      items: [
        "\"Explain how authentication works in this project.\"",
        "\"Find where this error is thrown and suggest a fix\" — see [AI code debugging](/ai-code-debugger).",
        "\"Add input validation to this form and write tests for it\" — see [AI code generation](/ai-code-generator).",
      ],
    },
    { type: "h2", text: "When to upgrade" },
    {
      type: "p",
      text: "Pro raises the usage allowance and unlocks every model, including the deep-reasoning ones. Prices are in Indian rupees, monthly or yearly, and you can cancel anytime.",
    },
  ],
  faq: [
    { q: "Is Nakka really free?", a: "Yes. The free plan has a monthly usage allowance and no card is needed to sign up." },
    { q: "Does the free plan work on private code?", a: "Yes. Nakka works on whatever project you open in VS Code." },
    { q: "What happens when I reach the free limit?", a: "The agent pauses until your allowance resets, or you can upgrade to Pro." },
  ],
  related: ["/product", "/byok", "/local-ai", "/alternatives/github-copilot"],
};

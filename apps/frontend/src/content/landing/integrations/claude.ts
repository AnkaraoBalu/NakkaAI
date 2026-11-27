import type { LandingContent } from "../../types";

export const claude: LandingContent = {
  path: "/integrations/claude",
  title: "Claude Coding Assistant in VS Code — Use Anthropic Models | Nakka",
  description:
    "Use Anthropic's Claude models as your AI coding agent in VS Code with Nakka. Strong at large refactors, codebase understanding and long tasks.",
  h1: "Use Claude as your coding agent in VS Code",
  intro:
    "Anthropic's Claude models are popular for coding because they handle long context and multi-step work well. Nakka lets you use them inside VS Code with the agent's full toolset.",
  blocks: [
    { type: "h2", text: "What you get" },
    {
      type: "ul",
      items: [
        "Pick Claude models from Nakka's model picker.",
        "Use them through your Nakka plan or your [own Anthropic API key](/byok).",
        "Codebase search, multi-file edits, terminal commands and subagents.",
      ],
    },
    { type: "h2", text: "Where Claude shines" },
    {
      type: "ul",
      items: [
        "Understanding a large, unfamiliar codebase.",
        "Refactors that touch many files.",
        "Long tasks: plan, implement, run tests, fix.",
      ],
    },
    { type: "h2", text: "Claude in Nakka vs Claude Code" },
    { type: "p", text: "Want Claude in a VS Code-first workflow with multiple model providers? Read [Nakka as a Claude Code alternative](/alternatives/claude-code)." },
  ],
  faq: [
    { q: "Do I need an Anthropic account?", a: "No — Claude is available through Nakka plans. Your own key is optional." },
  ],
  related: ["/alternatives/claude-code", "/integrations/openai", "/byok", "/ai-code-debugger"],
};

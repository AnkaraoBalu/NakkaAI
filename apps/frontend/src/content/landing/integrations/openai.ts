import type { LandingContent } from "../../types";

export const openai: LandingContent = {
  path: "/integrations/openai",
  title: "OpenAI Coding Assistant in VS Code — Use GPT Models | Nakka",
  description:
    "Use OpenAI GPT models as your coding agent inside VS Code with Nakka. Codebase search, multi-file edits and terminal commands, powered by OpenAI.",
  h1: "Use OpenAI models as your coding agent",
  intro:
    "Nakka lets you run the agent on OpenAI's models. You get Nakka's tools — codebase search, multi-file edits, terminal and subagents — with the GPT model you prefer.",
  blocks: [
    { type: "h2", text: "What you get" },
    {
      type: "ul",
      items: [
        "Choose OpenAI models from Nakka's model picker.",
        "Use them through your Nakka plan, or with your [own OpenAI API key](/byok).",
        "Switch to [Claude](/integrations/claude) or another model per task without changing tools.",
      ],
    },
    { type: "h2", text: "When OpenAI models are a good fit" },
    {
      type: "ul",
      items: [
        "Fast everyday edits and explanations.",
        "Reasoning-heavy tasks with OpenAI's reasoning models.",
        "Teams that already have OpenAI billing or credits.",
      ],
    },
    { type: "h2", text: "Get started" },
    { type: "p", text: "Install Nakka from the VS Code Marketplace, sign in, and pick an OpenAI model. Start on the [free plan](/free-ai-coding-assistant)." },
  ],
  faq: [
    { q: "Do I need an OpenAI account?", a: "No — OpenAI models are available through Nakka plans. Bring your own key only if you want to." },
  ],
  related: ["/integrations/claude", "/byok", "/local-ai", "/ai-code-generator"],
};

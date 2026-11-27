import type { LandingContent } from "../types";

export const byok: LandingContent = {
  path: "/byok",
  title: "BYOK AI Coding Assistant — Bring Your Own API Key | Nakka",
  description:
    "Use Nakka in VS Code with your own OpenAI, Anthropic or other provider API key. Keep your existing billing and model access.",
  h1: "Bring your own API key (BYOK)",
  intro:
    "Already pay for an AI provider? Plug your own API key into Nakka and use the agent with the account, limits and billing you already have.",
  blocks: [
    { type: "h2", text: "Why bring your own key" },
    {
      type: "ul",
      items: [
        "Use credits or enterprise agreements you already have with a provider.",
        "Pick exactly which model the agent uses.",
        "Keep usage and spend visible in your provider's own dashboard.",
        "Mix: use your key for one provider and Nakka's plans for others.",
      ],
    },
    { type: "h2", text: "Supported providers" },
    {
      type: "ul",
      items: [
        "[Anthropic Claude](/integrations/claude)",
        "[OpenAI](/integrations/openai)",
        "Google Gemini",
        "xAI",
        "Models on your own machine through [Ollama / local AI](/local-ai)",
      ],
    },
    { type: "h2", text: "How to set it up" },
    { type: "h3", text: "1. Create a key with your provider" },
    { type: "p", text: "Generate an API key in your provider's console." },
    { type: "h3", text: "2. Add it in Nakka" },
    { type: "p", text: "Open Nakka's settings in VS Code and paste the key for that provider." },
    { type: "h3", text: "3. Choose a model" },
    { type: "p", text: "Select the model you want the agent to use and start working." },
    { type: "h2", text: "Keep your key safe" },
    { type: "p", text: "Treat API keys like passwords: don't commit them to git, and rotate a key if you think it leaked. Read our [privacy policy](/privacy) for how Nakka handles data." },
  ],
  faq: [
    { q: "Do I still need a Nakka account?", a: "Yes, you sign in to Nakka; the key decides which provider account pays for the model calls." },
    { q: "Can I switch between my key and Nakka's plan?", a: "Yes, you can change the provider and model in settings." },
  ],
  related: ["/local-ai", "/integrations/openai", "/integrations/claude", "/free-ai-coding-assistant"],
};

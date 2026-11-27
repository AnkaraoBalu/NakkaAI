import type { LandingContent } from "../types";

export const localAi: LandingContent = {
  path: "/local-ai",
  title: "Local AI Coding Assistant with Ollama for VS Code | Nakka",
  description:
    "Run Nakka with local models through Ollama. An AI coding assistant in VS Code that can work with models running on your own machine.",
  h1: "A local AI coding assistant with Ollama",
  intro:
    "Some code can't leave your machine, and some days you're offline. Nakka can use models served by Ollama on your own computer, so the model runs locally.",
  blocks: [
    { type: "h2", text: "Why run models locally" },
    {
      type: "ul",
      items: [
        "Model requests stay on your machine.",
        "No per-request cost once the model is downloaded.",
        "Try open models such as Llama, Qwen or DeepSeek coder variants.",
      ],
    },
    { type: "h2", text: "Set up Ollama with Nakka" },
    { type: "h3", text: "1. Install Ollama and pull a model" },
    { type: "code", text: "ollama pull qwen2.5-coder" },
    { type: "h3", text: "2. Make sure Ollama is running" },
    { type: "p", text: "By default it listens on http://localhost:11434." },
    { type: "h3", text: "3. Choose Ollama in Nakka" },
    { type: "p", text: "In Nakka's settings in VS Code, select Ollama as the provider and pick your model." },
    { type: "h2", text: "What to expect" },
    {
      type: "p",
      text: "Local models are smaller than the largest cloud models, so they are best for focused tasks: explaining code, small edits and tests. For large multi-file changes, switch to a cloud model like [Claude](/integrations/claude) or [OpenAI](/integrations/openai), or use your [own API key](/byok). Speed depends on your hardware — a GPU or Apple Silicon helps a lot.",
    },
  ],
  faq: [
    { q: "Does Nakka work offline with Ollama?", a: "The model runs locally through Ollama. Signing in to Nakka still needs a connection." },
    { q: "Which local model is best for coding?", a: "Coder-tuned models such as Qwen2.5-Coder are a good start; pick the largest one your machine runs comfortably." },
  ],
  related: ["/byok", "/integrations/openai", "/integrations/claude", "/free-ai-coding-assistant"],
};

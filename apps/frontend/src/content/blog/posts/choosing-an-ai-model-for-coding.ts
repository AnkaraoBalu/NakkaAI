import type { BlogPost } from "../../types";

export const choosingModel: BlogPost = {
  slug: "choosing-an-ai-model-for-coding",
  title: "How to Choose an AI Model for Coding Tasks: Fast, Deep or Local",
  description:
    "A practical way to pick between fast, deep-reasoning and local models for coding: match the model to the task, the risk and your budget instead of always using the biggest one.",
  category: "ai-models",
  author: "Nakka Team",
  published: "2026-11-28",
  blocks: [
    { type: "p", text: "A common habit is to pick the most powerful model available and use it for everything. It works, but it is slow and expensive for tasks that never needed it. The opposite habit — always using the cheapest model — wastes your time on hard problems it cannot solve." },
    { type: "p", text: "Models change every few months, so a list of \"best models\" goes out of date quickly. What lasts is a method: match the model to the task. This post gives you that method, and does not rank specific model versions." },
    { type: "h2", text: "The three kinds of model you will use" },
    { type: "h3", text: "Fast, lighter models" },
    { type: "p", text: "Quick and cheap. Good at well-defined work with clear instructions: renaming, small edits, formatting, explaining a function, writing a simple test." },
    { type: "h3", text: "Deep-reasoning models" },
    { type: "p", text: "Slower and costlier, but better at problems with many interacting parts: tricky bugs, multi-file refactors, designing an approach before writing code, unfamiliar domains." },
    { type: "h3", text: "Local models" },
    { type: "p", text: "Run on your own machine, for example through Ollama. Nothing is sent to a provider, and there is no per-request cost once the model is downloaded. They are usually smaller than the largest cloud models, so they suit focused tasks. See [local AI coding with Ollama](/local-ai)." },
    { type: "h2", text: "Match the model to the task" },
    { type: "table", head: ["Task", "Start with", "Move up when"], rows: [
      ["Explain a function or file", "Fast model", "The explanation is shallow or wrong"],
      ["Small, clear edit", "Fast model", "It touches many files"],
      ["Write unit tests", "Fast model", "The logic under test is subtle"],
      ["Debug a flaky or confusing bug", "Deep-reasoning model", "—"],
      ["Refactor across many files", "Deep-reasoning model", "—"],
      ["Work on private code that cannot leave your machine", "Local model", "You can move that code to a provider you trust"],
    ] },
    { type: "h2", text: "Three questions to ask before you choose" },
    { type: "ul", items: [
      "**How hard is the task?** If you could explain the exact change in one sentence, a fast model is probably enough.",
      "**What does a mistake cost?** A wrong rename is a quick fix. A wrong change to payment code is not. Spend more on risky work.",
      "**Can this code leave my machine?** If not, your options are a local model or a provider your company has approved.",
    ] },
    { type: "h2", text: "A simple escalation habit" },
    { type: "p", text: "Start with the fast model. If the first answer is wrong or shallow, do not argue with it for ten messages. Switch to a deeper model and give it the same task. Switching is cheaper than a long back-and-forth with a model that is not strong enough." },
    { type: "h2", text: "Use your own key if you already pay a provider" },
    { type: "p", text: "If you already have an account with [OpenAI](/integrations/openai), [Anthropic](/integrations/claude) or another provider, [bringing your own key](/byok) lets you use that account directly, with the limits and billing you already have." },
    { type: "h2", text: "Judge by results, not by names" },
    { type: "p", text: "Benchmarks measure averages on tasks that are not yours. The best test is your own code: take two or three real tasks, run them on different models, and keep the one whose diffs you would actually merge. Re-test every few months, because the answer changes." },
  ],
  related: ["/byok", "/local-ai", "/blog/how-to-keep-ai-coding-costs-down"],
};

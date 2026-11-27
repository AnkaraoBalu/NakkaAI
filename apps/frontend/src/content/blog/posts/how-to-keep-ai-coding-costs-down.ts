import type { BlogPost } from "../../types";

export const keepCostsDown: BlogPost = {
  slug: "how-to-keep-ai-coding-costs-down",
  title: "How to Keep AI Coding Costs Down Without Slowing Yourself Down",
  description:
    "Seven practical habits that cut what you spend on AI coding assistants: scope your prompts, choose the right model, avoid repeated context, use your own key or local models, and know your plan's limits.",
  category: "pricing-guides",
  author: "Nakka Team",
  published: "2026-11-28",
  blocks: [
    { type: "p", text: "AI coding assistants are cheap compared with developer time, but the cost still adds up, especially for a student, a freelancer or a small team. Most of the money people waste is not on useful work. It goes on habits: vague prompts, huge context, and a heavyweight model used for a trivial edit." },
    { type: "p", text: "These are seven habits that lower usage without making you slower. They apply to any AI coding tool." },
    { type: "h2", text: "1. Scope every request" },
    { type: "p", text: "\"Improve this project\" makes an agent read everything and try everything. \"Add a max-length check to the title field in the signup form and a test for it\" makes it read two files." },
    { type: "ul", items: [
      "Name the file, function or feature.",
      "Say what \"done\" looks like.",
      "Say what not to touch.",
    ] },
    { type: "p", text: "A scoped request is cheaper and also gives better results." },
    { type: "h2", text: "2. Use the lightest model that works" },
    { type: "p", text: "Deep-reasoning models cost more per request. Use them for hard problems and use a fast model for edits, explanations and simple tests. A good rule: start light, move up only when the answer is wrong. See [how to choose a model](/blog/choosing-an-ai-model-for-coding)." },
    { type: "h2", text: "3. Start fresh conversations for new tasks" },
    { type: "p", text: "In a long conversation, every new message carries the history before it. A new task in an old conversation pays for context it does not need. When you switch topics, start a new conversation." },
    { type: "h2", text: "4. Do not paste what the agent can read" },
    { type: "p", text: "If the agent can search your workspace, pointing at a file is cheaper and more accurate than pasting a whole file or a thousand lines of logs. Paste the specific error, not the entire log." },
    { type: "h2", text: "5. Stop a wrong path early" },
    { type: "p", text: "If an agent is heading the wrong way, interrupt it and correct it. Letting it finish a long wrong plan burns usage on work you will throw away." },
    { type: "h2", text: "6. Use your own key or a local model when it makes sense" },
    { type: "ul", items: [
      "If you already pay a provider, [bring your own key](/byok) instead of paying for the same models twice.",
      "For small, focused tasks, a [local model through Ollama](/local-ai) has no per-request cost after the download.",
    ] },
    { type: "h2", text: "7. Know your plan before you hit its limit" },
    { type: "p", text: "Check what your plan includes and how the allowance resets. On Nakka, the [free plan](/free-ai-coding-assistant) has an allowance that is enough to try the agent on a real project, and Pro raises it. Pro is priced in Indian rupees, monthly or yearly, so you know the exact amount charged without currency conversion." },
    { type: "h2", text: "A quick check on your own habits" },
    { type: "ul", items: [
      "Are my requests specific, or vague and open-ended?",
      "Am I using a deep-reasoning model for simple edits?",
      "Do I keep one conversation open for days?",
      "Am I pasting things the agent could read itself?",
    ] },
    { type: "p", text: "Fixing any two of these will probably lower your usage noticeably, with no loss in output." },
  ],
  related: ["/blog/choosing-an-ai-model-for-coding", "/free-ai-coding-assistant", "/byok"],
};

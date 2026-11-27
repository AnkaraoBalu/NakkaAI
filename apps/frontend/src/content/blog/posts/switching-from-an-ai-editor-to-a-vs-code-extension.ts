import type { BlogPost } from "../../types";

export const switchingToExtension: BlogPost = {
  slug: "switching-from-an-ai-editor-to-a-vs-code-extension",
  title: "Thinking of Leaving an AI Editor? A Practical Checklist for Switching to a VS Code Extension",
  description:
    "How to decide whether to move from a standalone AI editor to an AI coding extension in regular VS Code, what to check first, and how to switch without losing your workflow.",
  category: "alternatives",
  author: "Nakka Team",
  published: "2026-11-28",
  blocks: [
    { type: "p", text: "Standalone AI editors have made many developers more productive. They also ask you to change something you may care about: the editor itself. If you are happy with your current setup, there is no reason to move. This post is for people who are not sure, and want a calm way to decide." },
    { type: "p", text: "We build an AI agent that runs as a VS Code extension, so we have an opinion. We will keep this to a checklist you can run yourself, and tell you when staying put is the right answer." },
    { type: "h2", text: "Reasons people consider switching" },
    { type: "ul", items: [
      "They want to stay on regular, official VS Code and its normal update cycle.",
      "Their team or employer standardises on VS Code.",
      "They want to use their own API key or a local model.",
      "They want billing in their own currency.",
      "They only want AI for bigger tasks, not as the centre of the whole editor.",
    ] },
    { type: "h2", text: "Reasons to stay where you are" },
    { type: "ul", items: [
      "You are happy with your current tool and the results it gives you.",
      "You rely on a feature that only the standalone editor offers.",
      "Your team has already standardised on it.",
    ] },
    { type: "p", text: "Switching tools has a real cost: time to set up, time to learn, and some weeks of being slightly slower. Only switch for a reason you can name." },
    { type: "h2", text: "Run a two-week trial instead of a big switch" },
    { type: "p", text: "You do not have to leave anything. An extension installs next to your current setup, so you can run both and compare." },
    { type: "ul", items: [
      "**Day 1:** install the extension and sign in. Try one task you already did last week.",
      "**Week 1:** use it only for bigger tasks — a bug, a refactor, a new endpoint.",
      "**Week 2:** use it for everything you would normally ask an AI to do.",
      "**End:** compare the diffs. Would you have merged them? Did you feel faster?",
    ] },
    { type: "h2", text: "What to check before you commit" },
    { type: "table", head: ["Check", "What to look for"], rows: [
      ["Your workflow", "Does it fit how you actually work, or only the demo?"],
      ["Models", "Can you choose the model, and use your own key if you want?"],
      ["Local models", "Do you need code to stay on your machine?"],
      ["Cost", "What is free, what is paid, and in which currency?"],
      ["Privacy", "What happens to your prompts and files?"],
      ["Switching back", "How easily can you go back if it is not for you?"],
    ] },
    { type: "h2", text: "What carries over, and what does not" },
    { type: "p", text: "Your code, git history and project settings stay where they are, because they live in your repository. What does not carry over is habits: shortcuts, the way you phrase prompts, and any custom rules you wrote for the old tool. Expect to rewrite those." },
    { type: "h2", text: "If you decide to try Nakka" },
    { type: "p", text: "Install the extension, sign up on the [free plan](/free-ai-coding-assistant), and run the same tasks you gave your current tool. Honest comparisons are here: [Nakka vs Cursor](/alternatives/cursor), [Nakka vs GitHub Copilot](/alternatives/github-copilot) and [Nakka vs Claude Code](/alternatives/claude-code). Each says when the other tool is the better choice." },
  ],
  related: ["/alternatives/cursor", "/alternatives/claude-code", "/blog/best-ai-coding-agents-for-vs-code"],
};

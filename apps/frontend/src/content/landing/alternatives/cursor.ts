import type { LandingContent } from "../../types";

export const cursor: LandingContent = {
  path: "/alternatives/cursor",
  title: "Cursor Alternative That Stays in VS Code | Nakka",
  description:
    "Looking for a Cursor alternative? Nakka is an AI coding agent that runs as an extension inside your existing VS Code, with INR pricing, BYOK and local models.",
  h1: "A Cursor alternative that stays inside VS Code",
  intro:
    "Cursor is a capable AI editor, but it is a separate app built on a fork of VS Code. Nakka takes a different approach: it is an extension, so you keep the VS Code you already have.",
  blocks: [
    { type: "h2", text: "Nakka vs Cursor at a glance" },
    {
      type: "table",
      head: ["", "Nakka", "Cursor"],
      rows: [
        ["Where it runs", "An extension inside regular VS Code", "Its own editor, built on a fork of VS Code"],
        ["Your VS Code setup", "Extensions, settings and keybindings stay as they are", "You move to a new editor"],
        ["Models", "Several providers, [your own API key](/byok) and [local models](/local-ai)", "See cursor.com for current options"],
        ["Pricing", "[Free plan](/free-ai-coding-assistant); Pro in Indian rupees", "See cursor.com for current pricing"],
      ],
    },
    { type: "h2", text: "Choose Nakka if" },
    {
      type: "ul",
      items: [
        "You want to stay on official VS Code and its update cycle.",
        "You want to bring your own key or run models locally.",
        "You prefer paying in INR.",
      ],
    },
    { type: "h2", text: "Choose Cursor if" },
    {
      type: "ul",
      items: [
        "You want an editor built entirely around AI, and switching editors is fine.",
        "Your team has already standardised on Cursor.",
      ],
    },
    { type: "h2", text: "Switching is easy" },
    { type: "p", text: "Because Nakka is just an extension, you can install it next to your current setup and try it on a real task today. See what it does for [debugging](/ai-code-debugger) and [code generation](/ai-code-generator)." },
  ],
  faq: [
    { q: "Can I use Nakka and Cursor together?", a: "Nakka is a VS Code extension. Cursor supports many VS Code extensions, but Nakka is built and tested for VS Code." },
    { q: "Is Nakka cheaper than Cursor?", a: "Nakka has a free plan and INR pricing; compare current prices on each site before deciding." },
  ],
  related: ["/alternatives/github-copilot", "/alternatives/claude-code", "/blog/best-ai-coding-agents-for-vs-code", "/product"],
};

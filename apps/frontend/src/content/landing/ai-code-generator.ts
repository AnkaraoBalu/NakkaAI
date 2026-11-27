import type { LandingContent } from "../types";

export const aiCodeGenerator: LandingContent = {
  path: "/ai-code-generator",
  title: "AI Code Generator for VS Code — Write Code From Plain English | Nakka",
  description:
    "Generate code with an AI agent that understands your whole project. Nakka writes functions, components, tests and migrations that fit your existing code.",
  h1: "AI code generation that fits your codebase",
  intro:
    "Most AI code generators write code in isolation. Nakka reads your project first — its structure, naming and existing helpers — so what it writes looks like code your team already writes.",
  blocks: [
    { type: "h2", text: "What you can generate" },
    {
      type: "ul",
      items: [
        "New functions, classes and React components.",
        "Unit and integration tests for existing code.",
        "API endpoints with validation and error handling.",
        "Database schema migrations.",
        "Boilerplate: configs, scripts, types from a JSON sample.",
      ],
    },
    { type: "h2", text: "How it works" },
    { type: "h3", text: "1. Describe the change" },
    { type: "p", text: "Write what you want in plain English, the way you would explain it to a teammate." },
    { type: "h3", text: "2. Nakka searches your code" },
    { type: "p", text: "The agent searches the whole workspace to find related files, existing utilities and conventions." },
    { type: "h3", text: "3. Review the edits" },
    { type: "p", text: "Changes appear as normal edits across one or more files. Keep what you like, ask for changes, or undo." },
    { type: "h2", text: "Generate, then verify" },
    {
      type: "p",
      text: "Nakka can run your tests and build in the terminal and fix what fails, so generated code is checked, not just written. When something breaks later, use it as an [AI debugger](/ai-code-debugger).",
    },
    { type: "h2", text: "Works with the model you choose" },
    {
      type: "p",
      text: "Use [Claude](/integrations/claude), [OpenAI](/integrations/openai) or other models, your [own API key](/byok), or [local models](/local-ai).",
    },
  ],
  faq: [
    { q: "Which languages does it support?", a: "Any language your project uses — Nakka reads and writes plain source files. It is strongest in popular languages like TypeScript, JavaScript, Python, Java and Go." },
    { q: "Will it overwrite my code?", a: "No change is hidden: every edit appears in your editor where you can review or undo it." },
  ],
  related: ["/ai-code-debugger", "/integrations/claude", "/blog/how-to-understand-a-new-codebase-with-ai", "/free-ai-coding-assistant"],
};

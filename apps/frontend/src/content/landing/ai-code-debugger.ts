import type { LandingContent } from "../types";

export const aiCodeDebugger: LandingContent = {
  path: "/ai-code-debugger",
  title: "AI Code Debugger for VS Code — Find and Fix Bugs Faster | Nakka",
  description:
    "Debug with an AI agent that reads stack traces, searches your codebase, runs commands and proposes fixes. Nakka works inside VS Code.",
  h1: "Debug faster with an AI agent in VS Code",
  intro:
    "Paste an error, describe a wrong behaviour, or point at a failing test. Nakka traces it through your code, runs what it needs to in the terminal, and proposes a fix you can review.",
  blocks: [
    { type: "h2", text: "What Nakka does when you debug" },
    {
      type: "ul",
      items: [
        "Reads the stack trace and opens the files it points to.",
        "Searches the codebase for callers, related state and recent changes.",
        "Runs tests, scripts or the build in the terminal to reproduce the problem.",
        "Explains the root cause in plain language before changing anything.",
        "Proposes a fix and can add a test that would have caught the bug.",
      ],
    },
    { type: "h2", text: "Bugs it is good at" },
    {
      type: "ul",
      items: [
        "Race conditions and async ordering problems.",
        "Type errors and null/undefined crashes.",
        "Failing tests after a refactor.",
        "Configuration and environment mistakes.",
        "\"It works locally but not in production\" — config, env vars and build differences.",
      ],
    },
    { type: "h2", text: "A typical session" },
    { type: "code", text: "You:   Tests in auth.spec.ts started failing after the last merge.\nNakka: Runs the tests, finds the failing assertion, traces it to a\n       changed token expiry check, explains why, and proposes a fix." },
    { type: "h2", text: "You stay in control" },
    {
      type: "p",
      text: "Nakka shows its reasoning and every edit. Nothing is committed for you. Pair it with [code generation](/ai-code-generator) to write the regression test.",
    },
  ],
  faq: [
    { q: "Can it run my tests?", a: "Yes. The agent can run terminal commands such as your test runner or build, and read the output." },
    { q: "Does it need my whole codebase?", a: "It searches your workspace as needed, so it can follow a bug across files." },
  ],
  related: ["/ai-code-generator", "/alternatives/cursor", "/blog/debugging-with-an-ai-agent", "/product"],
};

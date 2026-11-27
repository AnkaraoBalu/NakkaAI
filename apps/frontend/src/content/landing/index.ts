import type { LandingContent } from "../types";
import { freeAiCodingAssistant } from "./free-ai-coding-assistant";
import { aiCodeGenerator } from "./ai-code-generator";
import { aiCodeDebugger } from "./ai-code-debugger";
import { byok } from "./byok";
import { localAi } from "./local-ai";
import { openai } from "./integrations/openai";
import { claude } from "./integrations/claude";
import { cursor } from "./alternatives/cursor";
import { claudeCode } from "./alternatives/claude-code";
import { githubCopilot } from "./alternatives/github-copilot";

// Keyword pages, one per search intent. Same-intent keywords are merged with a
// 301 in public/_redirects (e.g. /ai-coding-assistant → /product).
export const LANDING_PAGES: LandingContent[] = [
  freeAiCodingAssistant,
  aiCodeGenerator,
  aiCodeDebugger,
  byok,
  localAi,
  openai,
  claude,
  cursor,
  claudeCode,
  githubCopilot,
];

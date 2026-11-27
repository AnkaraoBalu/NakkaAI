import type { BlogPost } from "../types";
import { understandCodebase } from "./posts/how-to-understand-a-new-codebase-with-ai";
import { debuggingWithAgent } from "./posts/debugging-with-an-ai-agent";
import { bestAgents } from "./posts/best-ai-coding-agents-for-vs-code";
import { choosingModel } from "./posts/choosing-an-ai-model-for-coding";
import { keepCostsDown } from "./posts/how-to-keep-ai-coding-costs-down";
import { typescriptRefactor } from "./posts/typescript-refactoring-with-an-ai-agent";
import { switchingToExtension } from "./posts/switching-from-an-ai-editor-to-a-vs-code-extension";
import { agentVsAutocomplete } from "./posts/ai-coding-agent-vs-autocomplete";

export { BLOG_CATEGORIES } from "./categories";

// Newest first. Within a day: the order listed here.
export const BLOG_POSTS: BlogPost[] = [
  understandCodebase,
  debuggingWithAgent,
  bestAgents,
  choosingModel,
  keepCostsDown,
  typescriptRefactor,
  switchingToExtension,
  agentVsAutocomplete,
].sort((a, b) => (b.updated ?? b.published).localeCompare(a.updated ?? a.published));

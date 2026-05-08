import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { registerImplementationPlanPrompt } from "../prompts/implementation-plan.prompt.js";
import { registerPrReviewPrompt } from "../prompts/pr-review.prompt.js";
import { registerSecurityReviewPrompt } from "../prompts/security-review.prompt.js";
import { registerAccessibilityReviewPrompt } from "../prompts/accessibility-review.prompt.js";
import { registerArchitectureReviewPrompt } from "../prompts/architecture-review.prompt.js";
import { registerTokenOptimizedDebuggingPrompt } from "../prompts/token-optimized-debugging.prompt.js";
import { registerContextPackRequestPrompt } from "../prompts/context-pack-request.prompt.js";
import { logger } from "../logging/logger.js";

export function registerPrompts(server: McpServer) {
  registerImplementationPlanPrompt(server);
  registerPrReviewPrompt(server);
  registerSecurityReviewPrompt(server);
  registerAccessibilityReviewPrompt(server);
  registerArchitectureReviewPrompt(server);
  registerTokenOptimizedDebuggingPrompt(server);
  registerContextPackRequestPrompt(server);
  logger.info("Registered 7 prompts");
}

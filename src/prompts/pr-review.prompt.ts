import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";

export function registerPrReviewPrompt(server: McpServer) {
  server.registerPrompt(
    "ai_pr_review",
    {
      title: "AI PR Review",
      description: "Review a pull request diff using Shipwright engineering standards",
      argsSchema: {
        diffSummary: z.string().describe("Summary of the changes in this PR"),
        filesChanged: z.string().describe("List of files changed"),
        riskLevel: z.enum(["low", "medium", "high", "critical"]).describe("Assessed risk level"),
        focusAreas: z.string().optional().describe("Specific areas to focus on"),
      },
    },
    ({ diffSummary, filesChanged, riskLevel, focusAreas }) => ({
      messages: [
        {
          role: "user" as const,
          content: {
            type: "text" as const,
            text: `Review this pull request using the Shipwright AI-Assisted Delivery Lab PR Review Standard.

Diff Summary: ${diffSummary}
Files Changed: ${filesChanged}
Risk Level: ${riskLevel}
${focusAreas ? `Focus Areas: ${focusAreas}` : ""}

Check:
- Architecture: fits existing patterns, no unnecessary abstractions
- Code quality: SOLID, DRY, KISS principles
- TypeScript: strict typing, no untyped \`any\`
- Tests: new behavior has test coverage
- Security: no secrets, no injection vectors, auth checks present
- Accessibility: semantic HTML and ARIA on UI changes
- Performance: no N+1 queries, no unnecessary re-renders
- Dependencies: no unjustified new deps
- No hallucinated APIs or library methods

Return findings grouped by severity:
🔴 Critical | 🟠 High | 🟡 Medium | 🔵 Low

For each finding: location, description, suggested fix.

⚠️ IMPORTANT: Do not approve this PR. The human reviewer is the reviewer of record.`,
          },
        },
      ],
    })
  );
}

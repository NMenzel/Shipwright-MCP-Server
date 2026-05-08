import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";

export function registerContextPackRequestPrompt(server: McpServer) {
  server.registerPrompt(
    "context_pack_request",
    {
      title: "Context Pack Request",
      description: "Generate a context pack for a specific AI-assisted engineering task",
      argsSchema: {
        taskType: z.enum(["feature", "bugfix", "refactor", "pr-review", "security-review", "accessibility-review", "architecture-review"]).describe("Type of task"),
        technologies: z.string().optional().describe("Technologies involved"),
        riskLevel: z.enum(["low", "medium", "high", "critical"]).optional().describe("Risk level"),
      },
    },
    ({ taskType, technologies, riskLevel }) => ({
      messages: [
        {
          role: "user" as const,
          content: {
            type: "text" as const,
            text: `Generate a concise context pack for this task.

Task Type: ${taskType}
${technologies ? `Technologies: ${technologies}` : ""}
${riskLevel ? `Risk Level: ${riskLevel}` : ""}

Use the build_context_pack tool with these parameters to retrieve the authoritative context pack from the Shipwright knowledge base.

The context pack should include:
- Project rules (5-10 items)
- Relevant standards with URIs
- Relevant controls with URIs
- Checklist items for this task type
- Warnings for high-risk areas

${riskLevel === "high" || riskLevel === "critical" ? "⚠️ HIGH RISK: Include all relevant controls and human approval requirements." : ""}`,
          },
        },
      ],
    })
  );
}

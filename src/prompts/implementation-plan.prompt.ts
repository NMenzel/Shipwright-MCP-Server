import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";

export function registerImplementationPlanPrompt(server: McpServer) {
  server.registerPrompt(
    "implementation_plan",
    {
      title: "Implementation Plan",
      description: "Generate a structured implementation plan before writing any code",
      argsSchema: {
        featureDescription: z.string().describe("What needs to be built"),
        techStack: z.string().describe("Technologies and frameworks in use"),
        existingPatterns: z.string().optional().describe("Relevant existing patterns or conventions"),
        riskLevel: z.enum(["low", "medium", "high"]).optional().describe("Risk level of the change"),
      },
    },
    ({ featureDescription, techStack, existingPatterns, riskLevel }) => ({
      messages: [
        {
          role: "user" as const,
          content: {
            type: "text" as const,
            text: `You are an experienced software engineer following the Shipwright AI-Assisted Delivery Lab standards.

Before writing any code, create a detailed implementation plan.

Feature: ${featureDescription}
Tech Stack: ${techStack}
${existingPatterns ? `Existing Patterns: ${existingPatterns}` : ""}
${riskLevel ? `Risk Level: ${riskLevel}` : ""}

Provide:
1. Component breakdown with clear responsibilities (one responsibility per component)
2. Data flow (text format)
3. Files to create/modify with exact paths and purpose
4. Implementation order with dependencies noted
5. Test strategy (what to test and how)
6. Human review checkpoints
${riskLevel === "high" ? "\n⚠️ HIGH RISK: Flag all security, compliance, and architectural concerns explicitly." : ""}

Do not write implementation code. Return a structured plan only.
Human review is required before implementation begins.`,
          },
        },
      ],
    })
  );
}

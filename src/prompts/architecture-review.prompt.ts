import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";

export function registerArchitectureReviewPrompt(server: McpServer) {
  server.registerPrompt(
    "architecture_review",
    {
      title: "Architecture Review",
      description: "Evaluate architectural implications of a proposed change",
      argsSchema: {
        proposedChange: z.string().describe("Description of the proposed architectural change"),
        currentArchitecture: z.string().describe("Brief description of current architecture"),
        constraints: z.string().optional().describe("Known constraints (performance, compliance, team, etc.)"),
      },
    },
    ({ proposedChange, currentArchitecture, constraints }) => ({
      messages: [
        {
          role: "user" as const,
          content: {
            type: "text" as const,
            text: `Evaluate the architectural implications of this change.

Proposed Change: ${proposedChange}
Current Architecture: ${currentArchitecture}
${constraints ? `Constraints: ${constraints}` : ""}

Evaluate:
1. Fit with existing patterns and boundaries
2. Coupling and cohesion impact
3. Scalability and performance implications at expected load
4. Data consistency and integrity implications
5. Migration complexity and rollback strategy
6. Risk to existing functionality
7. Alternative approaches and trade-offs
8. Operational complexity added

Return a structured assessment:
- Recommendation: Proceed / Proceed with modifications / Reject
- Key risks with mitigation strategies
- Alternative approaches worth considering
- Specific human review checkpoints required

⚠️ Foundational architectural decisions require human architect sign-off before implementation.`,
          },
        },
      ],
    })
  );
}

import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";

export function registerTokenOptimizedDebuggingPrompt(server: McpServer) {
  server.registerPrompt(
    "token_optimized_debugging",
    {
      title: "Token-Optimized Debugging",
      description: "Systematically debug an issue with minimal token usage",
      argsSchema: {
        bugDescription: z.string().describe("What is broken and how to reproduce"),
        errorMessage: z.string().optional().describe("Error message or stack trace"),
        relevantCode: z.string().describe("Only the relevant code; not the entire file"),
      },
    },
    ({ bugDescription, errorMessage, relevantCode }) => ({
      messages: [
        {
          role: "user" as const,
          content: {
            type: "text" as const,
            text: `Debug this issue. Be concise.

Bug: ${bugDescription}
${errorMessage ? `Error: ${errorMessage}` : ""}
Code: ${relevantCode}

Return:
1. Root cause (1-2 sentences)
2. Minimal fix (code only, no explanation unless non-obvious)
3. Regression test (one test case)

No preamble. No summary. Fix root cause, not symptom.`,
          },
        },
      ],
    })
  );
}

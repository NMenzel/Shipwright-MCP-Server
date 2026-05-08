import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";

export function registerSecurityReviewPrompt(server: McpServer) {
  server.registerPrompt(
    "security_review",
    {
      title: "Security Review",
      description: "Identify security vulnerabilities in code changes",
      argsSchema: {
        codeOrDiff: z.string().describe("Code or diff to review"),
        context: z.string().describe("What this code does and where it runs"),
        dataTypes: z.string().optional().describe("Types of data handled (PII, financial, etc.)"),
      },
    },
    ({ codeOrDiff, context, dataTypes }) => ({
      messages: [
        {
          role: "user" as const,
          content: {
            type: "text" as const,
            text: `Perform a security review of the following code.

Code/Diff: ${codeOrDiff}
Context: ${context}
${dataTypes ? `Data Types Handled: ${dataTypes}` : ""}

Check for OWASP Top 10 and:
- Injection (SQL, NoSQL, command, LDAP, XSS)
- Secrets or credentials hardcoded or logged
- Insecure deserialization
- Broken authentication or authorization
- Sensitive data exposure or logging
- Path traversal
- Security misconfiguration
- Dependency vulnerabilities
- Insufficient input validation at boundaries

Return findings with:
- Severity: Critical / High / Medium / Low
- Location in code
- Description of risk
- Recommended remediation

⚠️ AI cannot certify security compliance. Human security review required before production.`,
          },
        },
      ],
    })
  );
}

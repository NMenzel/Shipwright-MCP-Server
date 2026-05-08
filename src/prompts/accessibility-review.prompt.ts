import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";

export function registerAccessibilityReviewPrompt(server: McpServer) {
  server.registerPrompt(
    "accessibility_review",
    {
      title: "Accessibility Review",
      description: "Review UI components for WCAG 2.2 AA accessibility compliance",
      argsSchema: {
        componentCode: z.string().describe("Component code to review"),
        componentType: z.string().optional().describe("Type of component (button, form, modal, etc.)"),
        standard: z.string().optional().describe("Standard to check against (default: WCAG 2.2 AA)"),
      },
    },
    ({ componentCode, componentType, standard }) => ({
      messages: [
        {
          role: "user" as const,
          content: {
            type: "text" as const,
            text: `Review this component for accessibility issues against ${standard ?? "WCAG 2.2 AA"}.

Component: ${componentCode}
${componentType ? `Component Type: ${componentType}` : ""}

Check:
- Semantic HTML structure (native elements before ARIA)
- Keyboard navigation and focus order
- ARIA roles, labels, and descriptions
- Color contrast (text 4.5:1, UI 3:1)
- Focus indicators visible and clear
- Error messages associated with inputs
- Interactive elements have accessible names
- Screen reader announcements for dynamic content

Return issues with:
- WCAG criterion reference (e.g., 1.1.1, 2.4.7)
- Severity: Critical / Major / Minor
- Description
- Suggested fix with code example

⚠️ AI cannot certify WCAG compliance. Manual testing with screen readers (VoiceOver, NVDA) is required.`,
          },
        },
      ],
    })
  );
}

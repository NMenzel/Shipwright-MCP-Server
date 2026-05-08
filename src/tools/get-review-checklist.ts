import { z } from "zod";

export const GetReviewChecklistSchema = z.object({
  reviewType: z.enum([
    "ai-pr-review",
    "security-review",
    "accessibility-review",
    "architecture-review",
    "token-optimization-review",
  ]),
});

const CHECKLISTS: Record<string, { title: string; items: Array<{ id: string; label: string; required: boolean; rationale?: string }> }> = {
  "ai-pr-review": {
    title: "AI-Assisted PR Review Checklist",
    items: [
      { id: "pr-1", label: "Architecture fits existing patterns; no unnecessary abstractions", required: true },
      { id: "pr-2", label: "SOLID, DRY, KISS principles followed", required: true },
      { id: "pr-3", label: "TypeScript strict typing; no `any` without justification", required: true },
      { id: "pr-4", label: "Tests cover critical paths and edge cases", required: true },
      { id: "pr-5", label: "No hallucinated APIs or library methods used", required: true },
      { id: "pr-6", label: "Security: no secrets in code, no injection vectors", required: true },
      { id: "pr-7", label: "Accessibility: semantic HTML, ARIA where needed", required: false },
      { id: "pr-8", label: "Performance: no N+1 queries, no unnecessary re-renders", required: false },
      { id: "pr-9", label: "Dependencies: no new deps without justification", required: true },
      { id: "pr-10", label: "Human reviewer remains reviewer of record; AI does not approve", required: true, rationale: "AI cannot certify merge readiness" },
    ],
  },
  "security-review": {
    title: "Security Review Checklist",
    items: [
      { id: "sec-1", label: "No secrets, tokens, or credentials in source or comments", required: true },
      { id: "sec-2", label: "All inputs validated and sanitized at system boundaries", required: true },
      { id: "sec-3", label: "SQL/NoSQL queries use parameterized statements", required: true },
      { id: "sec-4", label: "Output properly escaped to prevent XSS", required: true },
      { id: "sec-5", label: "Auth checks present on all protected routes", required: true },
      { id: "sec-6", label: "No path traversal vulnerabilities", required: true },
      { id: "sec-7", label: "Dependency audit run; no high/critical CVEs unresolved", required: true },
      { id: "sec-8", label: "Sensitive data not logged", required: true },
      { id: "sec-9", label: "Rate limiting considered for public endpoints", required: false },
      { id: "sec-10", label: "Human security reviewer signs off before merge to main", required: true, rationale: "AI cannot certify security compliance" },
    ],
  },
  "accessibility-review": {
    title: "Accessibility Review Checklist",
    items: [
      { id: "a11y-1", label: "Semantic HTML used (not div-soup)", required: true },
      { id: "a11y-2", label: "All interactive elements keyboard-accessible", required: true },
      { id: "a11y-3", label: "Visible focus indicators present", required: true },
      { id: "a11y-4", label: "Accessible names on all buttons, icons, and inputs", required: true },
      { id: "a11y-5", label: "Color contrast meets WCAG 2.2 AA (4.5:1 text, 3:1 UI)", required: true },
      { id: "a11y-6", label: "Images have meaningful alt text or are marked decorative", required: true },
      { id: "a11y-7", label: "Error messages associated with their inputs", required: true },
      { id: "a11y-8", label: "No content flashes more than 3 times per second", required: true },
      { id: "a11y-9", label: "Screen reader tested (VoiceOver or NVDA)", required: false },
      { id: "a11y-10", label: "AI cannot certify WCAG compliance; manual review required", required: true, rationale: "Automated tools miss ~30-40% of issues" },
    ],
  },
  "architecture-review": {
    title: "Architecture Review Checklist",
    items: [
      { id: "arch-1", label: "Change fits the existing architectural boundaries", required: true },
      { id: "arch-2", label: "No circular dependencies introduced", required: true },
      { id: "arch-3", label: "Data flow is clear and documented if complex", required: true },
      { id: "arch-4", label: "No premature abstraction or over-engineering", required: true },
      { id: "arch-5", label: "Migrations are reversible; no destructive schema changes without plan", required: true },
      { id: "arch-6", label: "Performance implications considered for scale", required: false },
      { id: "arch-7", label: "Third-party dependencies vetted for maintenance status", required: true },
      { id: "arch-8", label: "Human architect reviews any foundational changes", required: true },
    ],
  },
  "token-optimization-review": {
    title: "Token Optimization Review Checklist",
    items: [
      { id: "tok-1", label: "Prompt includes only context relevant to the task", required: true },
      { id: "tok-2", label: "System prompt is concise and not duplicated in user message", required: true },
      { id: "tok-3", label: "Output format is specified (structured JSON, bullet list, etc.)", required: true },
      { id: "tok-4", label: "No redundant re-explanation of context already known", required: true },
      { id: "tok-5", label: "High-risk tasks use full context; not compressed", required: true, rationale: "Compressing security/compliance context increases error risk" },
      { id: "tok-6", label: "Prompt does not include entire file when only a section is needed", required: true },
    ],
  },
};

export function getReviewChecklist(_index: unknown, rawInput: unknown) {
  const { reviewType } = GetReviewChecklistSchema.parse(rawInput);
  const checklist = CHECKLISTS[reviewType];

  if (!checklist) {
    throw new Error(`No checklist found for review type: ${reviewType}`);
  }

  return { checklist };
}

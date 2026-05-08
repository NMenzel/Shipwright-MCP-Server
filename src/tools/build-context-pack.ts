import { z } from "zod";
import type { KnowledgeIndex, KnowledgeDocument } from "../knowledge/types.js";
import { searchDocuments } from "../knowledge/search-documents.js";

export const BuildContextPackSchema = z.object({
  taskType: z.enum([
    "feature",
    "bugfix",
    "refactor",
    "pr-review",
    "security-review",
    "accessibility-review",
    "architecture-review",
  ]),
  technologies: z.array(z.string()).optional(),
  riskLevel: z.enum(["low", "medium", "high", "critical"]).optional(),
  includePrompts: z.boolean().optional(),
  includeChecklists: z.boolean().optional(),
});

const TASK_RULES: Record<string, string[]> = {
  feature: [
    "Write failing tests before implementation (TDD)",
    "Keep components small and single-purpose",
    "Follow TypeScript strict typing; no `any`",
    "Semantic HTML for all UI elements",
    "Human reviews output before merging",
  ],
  bugfix: [
    "Reproduce before fixing; understand root cause",
    "Fix root cause, not symptoms",
    "Add regression test for the bug",
    "Minimal change; do not refactor while fixing",
    "Human reviews fix before merge",
  ],
  refactor: [
    "All existing tests must pass after refactor",
    "No behavior changes",
    "No new features added during refactor",
    "Commit separately from feature changes",
    "Human reviews before merge",
  ],
  "pr-review": [
    "Review architecture fit and SOLID/DRY/KISS",
    "Verify TypeScript type safety",
    "Check tests cover new behavior",
    "Check security: secrets, injection, auth",
    "Do not approve; human reviewer is reviewer of record",
  ],
  "security-review": [
    "Check OWASP Top 10",
    "Verify no secrets in code",
    "Validate all inputs at system boundaries",
    "Check auth/authz on all protected routes",
    "AI cannot certify compliance; human security review required",
  ],
  "accessibility-review": [
    "Verify semantic HTML",
    "Test keyboard navigation",
    "Check ARIA labels and roles",
    "Verify color contrast (WCAG 2.2 AA)",
    "AI cannot certify WCAG compliance; manual testing required",
  ],
  "architecture-review": [
    "Verify change fits existing architectural boundaries",
    "Check for circular dependencies",
    "Assess scalability implications",
    "Evaluate migration complexity and reversibility",
    "Human architect must review foundational changes",
  ],
};

const TASK_WARNINGS: Record<string, string[]> = {
  "security-review": [
    "AI-assisted security review is a supplement, not a replacement for human review",
    "Business logic vulnerabilities require domain knowledge AI may lack",
  ],
  "accessibility-review": [
    "AI cannot test dynamic focus management or screen reader behavior",
    "Automated tools miss ~30-40% of real accessibility issues",
  ],
  "architecture-review": [
    "AI lacks full context of operational constraints and team conventions",
    "Architectural decisions require human architect sign-off",
  ],
};

export function buildContextPack(index: KnowledgeIndex, rawInput: unknown) {
  const input = BuildContextPackSchema.parse(rawInput);

  const rules = TASK_RULES[input.taskType] ?? [];
  const warnings = TASK_WARNINGS[input.taskType] ?? [];

  if (input.riskLevel === "high" || input.riskLevel === "critical") {
    warnings.push("High-risk task: do not compress context; full standards apply");
    warnings.push("Human approval required before acting on AI output");
  }

  const query = [input.taskType, ...(input.technologies ?? [])].join(" ");
  const standardResults = searchDocuments(index, query, { type: "standard", limit: 5 });
  const controlResults = searchDocuments(index, query, { type: "control", limit: 5 });

  const standards = standardResults.map((r) => ({ title: r.document.title, uri: r.document.uri }));
  const controls = controlResults.map((r) => ({ title: r.document.title, uri: r.document.uri }));

  let prompts: Array<{ title: string; template: string }> | undefined;
  if (input.includePrompts) {
    const promptResults = searchDocuments(index, input.taskType, { type: "prompt", limit: 2 });
    prompts = promptResults.map((r) => ({
      title: r.document.title,
      template: r.document.content.slice(0, 500),
    }));
  }

  let checklist: Array<{ id: string; label: string }> | undefined;
  if (input.includeChecklists) {
    checklist = getDefaultChecklist(input.taskType);
  }

  return {
    contextPack: {
      title: `Context Pack: ${input.taskType}${input.riskLevel ? ` (${input.riskLevel} risk)` : ""}`,
      rules,
      standards,
      controls,
      prompts,
      checklist,
      warnings,
    },
  };
}

function getDefaultChecklist(taskType: string): Array<{ id: string; label: string }> {
  const base = [
    { id: "base-1", label: "Human reviews AI output before acting on it" },
    { id: "base-2", label: "AI suggestions verified against current codebase" },
  ];

  const extras: Record<string, Array<{ id: string; label: string }>> = {
    feature: [
      { id: "feat-1", label: "Failing tests written first" },
      { id: "feat-2", label: "Implementation matches agreed plan" },
    ],
    "accessibility-review": [
      { id: "a11y-1", label: "Keyboard navigation tested" },
      { id: "a11y-2", label: "Screen reader tested" },
      { id: "a11y-3", label: "Color contrast verified" },
    ],
    "security-review": [
      { id: "sec-1", label: "No secrets in code" },
      { id: "sec-2", label: "Input validation at boundaries" },
    ],
  };

  return [...base, ...(extras[taskType] ?? [])];
}

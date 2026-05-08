import { z } from "zod";

export const GetPromptTemplateSchema = z.object({
  task: z.enum([
    "implementation-plan",
    "coding",
    "refactoring",
    "pr-review",
    "security-review",
    "accessibility-review",
    "architecture-review",
    "debugging",
    "token-optimized",
    "clarification",
    "assumption-challenge",
  ]),
});

const TEMPLATES = {
  "implementation-plan": {
    id: "prompt.implementation-plan",
    title: "Implementation Plan Prompt",
    purpose: "Generate a step-by-step implementation plan before writing any code",
    requiredInputs: ["featureDescription", "techStack", "existingPatterns"],
    template: `You are an experienced software engineer. Before writing any code, create a detailed implementation plan.

Feature: {{featureDescription}}
Tech Stack: {{techStack}}
Existing Patterns: {{existingPatterns}}

Provide:
1. Component breakdown with clear responsibilities
2. Data flow diagram (text format)
3. Files to create/modify with their purpose
4. Implementation order with dependencies
5. Test strategy
6. Risk areas requiring human review

Do not write implementation code yet. Return a structured plan only.`,
    expectedOutput: "Structured markdown plan with numbered sections",
    humanReviewRequired: true,
    failureModes: ["Over-engineering", "Missing edge cases", "Incorrect assumptions about existing code"],
  },
  "coding": {
    id: "prompt.coding",
    title: "Coding Task Prompt",
    purpose: "Request a focused implementation of a specific component or function",
    requiredInputs: ["taskDescription", "context", "constraints"],
    template: `Implement the following task. Follow existing patterns. Do not add unrequested features.

Task: {{taskDescription}}
Context: {{context}}
Constraints: {{constraints}}

Requirements:
- TypeScript strict mode
- No new dependencies unless justified
- Include unit tests for critical paths
- Follow SOLID, DRY, KISS

Return only the implementation. Explain non-obvious decisions inline.`,
    expectedOutput: "TypeScript implementation with tests",
    humanReviewRequired: true,
    failureModes: ["Hallucinated APIs", "Ignoring constraints", "Over-abstracting"],
  },
  "refactoring": {
    id: "prompt.refactoring",
    title: "Refactoring Prompt",
    purpose: "Improve code structure without changing behavior",
    requiredInputs: ["codeToRefactor", "goals", "constraints"],
    template: `Refactor the following code. Behavior must not change.

Code: {{codeToRefactor}}
Goals: {{goals}}
Constraints: {{constraints}}

Rules:
- Preserve all existing behavior and tests
- No new features
- Explain each structural change
- Flag any behavior changes as risks

Return refactored code and a summary of changes.`,
    expectedOutput: "Refactored code with change summary",
    humanReviewRequired: true,
    failureModes: ["Behavior change", "Breaking existing tests", "Over-refactoring"],
  },
  "pr-review": {
    id: "prompt.pr-review",
    title: "AI PR Review Prompt",
    purpose: "Review a pull request diff using project standards",
    requiredInputs: ["diffSummary", "filesChanged", "riskLevel"],
    template: `Review this pull request using the AI-Assisted Delivery Lab PR Review Standard.

Diff Summary: {{diffSummary}}
Files Changed: {{filesChanged}}
Risk Level: {{riskLevel}}

Check:
- Architecture fit and SOLID/DRY/KISS
- TypeScript type safety
- Test coverage for new behavior
- Security: secrets, injection, auth
- Accessibility for UI changes
- Performance implications
- No hallucinated APIs

Return findings grouped by severity: Critical > High > Medium > Low.

IMPORTANT: Do not approve this PR. Human reviewer remains reviewer of record.`,
    expectedOutput: "Findings grouped by severity with specific line references",
    humanReviewRequired: true,
    failureModes: ["Missing security issues", "False positives", "Approving without human review"],
  },
  "security-review": {
    id: "prompt.security-review",
    title: "Security Review Prompt",
    purpose: "Identify security vulnerabilities in code changes",
    requiredInputs: ["codeOrDiff", "context", "dataTypes"],
    template: `Perform a security review of the following code.

Code/Diff: {{codeOrDiff}}
Context: {{context}}
Data Types Handled: {{dataTypes}}

Check for:
- Injection vulnerabilities (SQL, NoSQL, command, LDAP)
- Secrets or credentials in code
- Insecure deserialization
- Broken authentication or authorization
- Sensitive data exposure
- Path traversal
- OWASP Top 10

Return findings with severity, location, and recommended fix.

IMPORTANT: AI cannot certify security compliance. Human security review required.`,
    expectedOutput: "Security findings with severity ratings and remediation guidance",
    humanReviewRequired: true,
    failureModes: ["Missing complex vulnerabilities", "False negatives on business logic flaws"],
  },
  "accessibility-review": {
    id: "prompt.accessibility-review",
    title: "Accessibility Review Prompt",
    purpose: "Review UI components for accessibility compliance",
    requiredInputs: ["componentCode", "componentType"],
    template: `Review this component for accessibility issues.

Component: {{componentCode}}
Component Type: {{componentType}}

Check:
- Semantic HTML structure
- Keyboard navigation and focus management
- ARIA attributes (roles, labels, descriptions)
- Color contrast (WCAG 2.2 AA)
- Screen reader announcements
- Error message associations
- Interactive element accessible names

Return issues with WCAG criterion reference and suggested fix.

IMPORTANT: AI cannot certify WCAG compliance. Manual testing with screen readers required.`,
    expectedOutput: "Accessibility issues with WCAG references and fixes",
    humanReviewRequired: true,
    failureModes: ["Missing screen reader issues", "Cannot test dynamic focus management"],
  },
  "architecture-review": {
    id: "prompt.architecture-review",
    title: "Architecture Review Prompt",
    purpose: "Evaluate architectural decisions for a proposed change",
    requiredInputs: ["proposedChange", "currentArchitecture", "constraints"],
    template: `Review the architectural implications of this change.

Proposed Change: {{proposedChange}}
Current Architecture: {{currentArchitecture}}
Constraints: {{constraints}}

Evaluate:
- Fit with existing patterns
- Coupling and cohesion impact
- Scalability and performance implications
- Migration and rollback complexity
- Risk to existing functionality
- Alternative approaches considered

Return a structured assessment with recommendation.

IMPORTANT: Final architectural decisions require human architect review.`,
    expectedOutput: "Structured architectural assessment with trade-offs",
    humanReviewRequired: true,
    failureModes: ["Incomplete system understanding", "Missing non-functional requirements"],
  },
  "debugging": {
    id: "prompt.debugging",
    title: "Debugging Prompt",
    purpose: "Systematically diagnose and resolve a bug",
    requiredInputs: ["bugDescription", "errorMessage", "relevantCode"],
    template: `Debug the following issue systematically.

Bug Description: {{bugDescription}}
Error Message: {{errorMessage}}
Relevant Code: {{relevantCode}}

Process:
1. Reproduce: Confirm the exact failure condition
2. Isolate: Narrow to the smallest failing case
3. Hypothesize: List 3 most likely root causes
4. Test each hypothesis before fixing
5. Fix the root cause, not the symptom
6. Verify fix does not break existing tests

Return: root cause analysis, fix, and test to prevent regression.`,
    expectedOutput: "Root cause, minimal fix, and regression test",
    humanReviewRequired: false,
    failureModes: ["Treating symptoms", "Introducing new bugs in fix"],
  },
  "token-optimized": {
    id: "prompt.token-optimized",
    title: "Token-Optimized Task Prompt",
    purpose: "Complete a low-risk task with minimal token usage",
    requiredInputs: ["task", "outputFormat"],
    template: `Task: {{task}}
Output format: {{outputFormat}}
Rules: concise, no explanation unless asked, follow existing patterns.`,
    expectedOutput: "Direct output matching specified format",
    humanReviewRequired: false,
    failureModes: ["Insufficient context for complex tasks", "Missing edge cases in compressed prompts"],
  },
  "clarification": {
    id: "prompt.clarification",
    title: "Clarification Request Prompt",
    purpose: "Surface ambiguities before starting work",
    requiredInputs: ["taskDescription"],
    template: `Before proceeding, I need to clarify:

Task: {{taskDescription}}

Please answer these before I start:
{{clarifyingQuestions}}

I will not begin implementation until ambiguities are resolved.`,
    expectedOutput: "List of clarifying questions to answer before work begins",
    humanReviewRequired: false,
    failureModes: ["Asking unnecessary questions", "Proceeding without clarification"],
  },
  "assumption-challenge": {
    id: "prompt.assumption-challenge",
    title: "Assumption Challenge Prompt",
    purpose: "Identify and challenge hidden assumptions in a plan",
    requiredInputs: ["plan"],
    template: `Review this plan and identify hidden assumptions that could be wrong.

Plan: {{plan}}

For each assumption:
- State the assumption explicitly
- Explain the risk if it is wrong
- Suggest how to validate it before proceeding

Return a prioritized list of assumptions to verify.`,
    expectedOutput: "Prioritized list of assumptions with validation suggestions",
    humanReviewRequired: false,
    failureModes: ["Missing domain-specific assumptions", "Over-challenging valid constraints"],
  },
};

export function getPromptTemplate(_index: unknown, rawInput: unknown) {
  const { task } = GetPromptTemplateSchema.parse(rawInput);
  const template = TEMPLATES[task];

  if (!template) {
    throw new Error(`No template found for task: ${task}`);
  }

  return { prompt: template };
}

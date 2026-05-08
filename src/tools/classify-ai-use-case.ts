import { z } from "zod";

export const ClassifyAiUseCaseSchema = z.object({
  description: z.string().min(1, "description is required"),
  dataTypes: z.array(z.string()).optional(),
  toolAccess: z.array(z.string()).optional(),
  canWriteToRepo: z.boolean().optional(),
  canAccessCustomerData: z.boolean().optional(),
  canDeploy: z.boolean().optional(),
  canSendExternalMessages: z.boolean().optional(),
});

type Classification = "allowed" | "restricted" | "prohibited";

interface ClassificationResult {
  classification: Classification;
  rationale: string;
  requiredControls: string[];
  humanApprovalRequired: boolean;
  recommendedNextStep: string;
}

const PROHIBITED_PATTERNS = [
  {
    // Match credential values in-prompt — NOT token-related code (JWT, CSRF, pagination)
    pattern: /\b(api[_\s-]?key|api[_\s-]?secret|secret[_\s-]?key|private[_\s-]?key|client[_\s-]?secret)\b|(?<!\w)(password|credential)(?!\s*(validation|check|field|input|form|reset|strength))/i,
    reason: "Secrets or credentials referenced in AI prompt scope",
  },
  {
    // Catch both "autonomous...merge" and "merges...autonomously"
    pattern: /autonomous.*merge|auto.*deploy|self.*deploy|autonomous.*push|merge.*autonomous|auto.*merge/i,
    reason: "Autonomous merge or deployment detected",
  },
];

const RESTRICTED_KEYWORDS = [
  "auth", "authentication", "authorization", "migration", "database schema",
  "infrastructure", "terraform", "kubernetes", "production", "payment",
  "compliance", "legal", "gdpr", "hipaa", "pci",
  "oauth", "jwt", "token refresh", "access token",
];

export function classifyAiUseCase(rawInput: unknown): ClassificationResult {
  const input = ClassifyAiUseCaseSchema.parse(rawInput);

  // --- Prohibited checks ---
  for (const { pattern, reason } of PROHIBITED_PATTERNS) {
    if (pattern.test(input.description)) {
      return {
        classification: "prohibited",
        rationale: reason,
        requiredControls: ["Remove secrets from prompt scope", "Human review required before any retry"],
        humanApprovalRequired: true,
        recommendedNextStep: "Stop. Do not proceed. Address the prohibited pattern before retrying.",
      };
    }
  }

  if (input.canDeploy) {
    return {
      classification: "prohibited",
      rationale: "Autonomous deployment actions are prohibited in MVP",
      requiredControls: ["All deployments require human approval", "CI/CD gates must not be bypassed"],
      humanApprovalRequired: true,
      recommendedNextStep: "Remove deployment capability. Limit to proposal or plan only.",
    };
  }

  const hasSecretDataType = input.dataTypes?.some((d) =>
    /secret|password|credential|private.?key/i.test(d)
  );
  if (hasSecretDataType) {
    return {
      classification: "prohibited",
      rationale: "Use case involves secrets or credentials as data types",
      requiredControls: ["Never pass secrets to AI prompts"],
      humanApprovalRequired: true,
      recommendedNextStep: "Remove secrets from data scope entirely.",
    };
  }

  // --- Restricted checks ---
  const isRestrictedByKeyword = RESTRICTED_KEYWORDS.some((kw) =>
    input.description.toLowerCase().includes(kw)
  );

  const hasRestrictedTools = input.toolAccess?.some((t) =>
    /database|db|auth|deploy|shell|exec|git.?push|merge/i.test(t)
  );

  if (
    input.canAccessCustomerData ||
    input.canWriteToRepo ||
    input.canSendExternalMessages ||
    isRestrictedByKeyword ||
    hasRestrictedTools
  ) {
    const controls: string[] = [];
    if (input.canAccessCustomerData) controls.push("Data Processing Agreement required", "PII handling policy must apply");
    if (input.canWriteToRepo) controls.push("All repo writes require human review before merge", "Branch protection rules must be active");
    if (input.canSendExternalMessages) controls.push("All external message recipients and content must be human-approved", "Message audit log required", "Rate limiting and scope restriction required");
    if (isRestrictedByKeyword) controls.push("Human expert review required", "Non-inferiority evaluation before production use");
    if (hasRestrictedTools) controls.push("Tool access must be scoped to minimum necessary", "Audit log required");

    return {
      classification: "restricted",
      rationale: "Use case involves sensitive capabilities requiring additional controls",
      requiredControls: controls.length > 0 ? controls : ["Human review required"],
      humanApprovalRequired: true,
      recommendedNextStep: "Apply required controls and get human approval before proceeding.",
    };
  }

  // --- Allowed ---
  return {
    classification: "allowed",
    rationale: "Low-risk task with no sensitive data, write access, or deployment scope",
    requiredControls: ["Human reviews output before acting on it"],
    humanApprovalRequired: false,
    recommendedNextStep: "Proceed with standard human-in-the-loop review of AI output.",
  };
}

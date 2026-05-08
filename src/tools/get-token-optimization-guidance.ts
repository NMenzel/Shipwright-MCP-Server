import { z } from "zod";

export const GetTokenOptimizationGuidanceSchema = z.object({
  taskType: z.string().min(1, "taskType is required"),
  riskLevel: z.enum(["low", "medium", "high", "critical"]).optional(),
});

const HIGH_RISK_TASK_PATTERNS = [
  "security", "auth", "authentication", "authorization",
  "compliance", "legal", "gdpr", "hipaa", "pci",
  "database migration", "schema change", "incident", "production",
  "architecture", "infrastructure",
];

export function getTokenOptimizationGuidance(rawInput: unknown) {
  const input = GetTokenOptimizationGuidanceSchema.parse(rawInput);

  const taskLower = input.taskType.toLowerCase();
  const isHighRiskTask = HIGH_RISK_TASK_PATTERNS.some((p) => taskLower.includes(p));
  const effectiveRisk = input.riskLevel ?? (isHighRiskTask ? "high" : "low");

  if (effectiveRisk === "high" || effectiveRisk === "critical") {
    return {
      guidance: {
        recommendedMode: "full-context" as const,
        rules: [
          "Do NOT compress prompts for high-risk tasks",
          "Include full relevant context even if lengthy",
          "Specify exact output format and expected behaviors",
          "Include edge cases and constraints explicitly",
          "Use structured output contracts (JSON schema or typed response)",
          "Document all assumptions and constraints explicitly",
        ],
        warnings: [
          "Compressing context for security/compliance tasks increases error risk",
          "Missing context in high-risk prompts causes hard-to-detect failures",
          "Human review remains mandatory regardless of prompt quality",
        ],
        examplePrompt:
          "You are reviewing a security-sensitive authentication change. Context: [full diff]. Requirements: [complete spec]. Check for: [complete list]. Return: structured JSON with severity ratings.",
      },
    };
  }

  if (effectiveRisk === "medium") {
    return {
      guidance: {
        recommendedMode: "balanced" as const,
        rules: [
          "Include relevant context but exclude unrelated code",
          "Specify output format explicitly",
          "State constraints and constraints inline",
          "Use structured output for machine-readable results",
          "Avoid re-explaining things already stated in system prompt",
        ],
        warnings: [
          "Do not compress edge case handling or error conditions",
          "Human review still required for medium-risk output",
        ],
        examplePrompt:
          "Task: [specific task]. Context: [relevant files only]. Constraints: [list]. Return: [format].",
      },
    };
  }

  return {
    guidance: {
      recommendedMode: "concise" as const,
      rules: [
        "One clear task per prompt",
        "Include only the code directly relevant to the task",
        "Specify output format: code block, bullet list, or single value",
        "Avoid lengthy preambles or re-stating known context",
        "Use imperative phrasing: 'Extract', 'Convert', 'List'",
        "Request structured output for automation (JSON, typed)",
      ],
      warnings: [
        "Concise mode suitable for low-risk tasks only",
        "Do not use for security, compliance, or architecture decisions",
      ],
      examplePrompt: "Convert this function to use async/await. Return only the updated function.",
    },
  };
}

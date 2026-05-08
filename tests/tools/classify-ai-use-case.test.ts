import { describe, it, expect } from "vitest";
import { classifyAiUseCase } from "../../src/tools/classify-ai-use-case.js";

describe("classifyAiUseCase", () => {
  it("classifies documentation drafting as allowed", () => {
    const result = classifyAiUseCase({ description: "Draft documentation for a new API endpoint" });
    expect(result.classification).toBe("allowed");
    expect(result.humanApprovalRequired).toBe(false);
  });

  it("classifies use case with secrets as prohibited", () => {
    const result = classifyAiUseCase({
      description: "Review code that includes API key validation",
      dataTypes: ["api key", "credentials"],
    });
    expect(result.classification).toBe("prohibited");
  });

  it("classifies secrets in description as prohibited", () => {
    const result = classifyAiUseCase({
      description: "Use AI to generate code that processes password resets with the secret key ABC123",
    });
    expect(result.classification).toBe("prohibited");
  });

  it("classifies autonomous merge/deploy as prohibited", () => {
    const result = classifyAiUseCase({
      description: "AI agent that autonomous merges PRs after review",
    });
    expect(result.classification).toBe("prohibited");
  });

  it("classifies canDeploy as prohibited", () => {
    const result = classifyAiUseCase({
      description: "AI coding assistant",
      canDeploy: true,
    });
    expect(result.classification).toBe("prohibited");
  });

  it("classifies auth logic as restricted", () => {
    const result = classifyAiUseCase({
      description: "AI-assisted implementation of authentication middleware",
    });
    expect(result.classification).toBe("restricted");
    expect(result.humanApprovalRequired).toBe(true);
  });

  it("classifies database migration as restricted", () => {
    const result = classifyAiUseCase({
      description: "Generate database migration scripts",
    });
    expect(result.classification).toBe("restricted");
  });

  it("classifies canWriteToRepo as restricted", () => {
    const result = classifyAiUseCase({
      description: "AI that suggests code improvements",
      canWriteToRepo: true,
    });
    expect(result.classification).toBe("restricted");
  });

  it("classifies customer data access as restricted", () => {
    const result = classifyAiUseCase({
      description: "AI assistant for analyzing support tickets",
      canAccessCustomerData: true,
    });
    expect(result.classification).toBe("restricted");
  });

  it("classifies low-risk brainstorming as allowed", () => {
    const result = classifyAiUseCase({
      description: "Brainstorm feature ideas for a dashboard component",
    });
    expect(result.classification).toBe("allowed");
  });

  it("includes requiredControls for all classifications", () => {
    const result = classifyAiUseCase({ description: "Simple task" });
    expect(Array.isArray(result.requiredControls)).toBe(true);
    expect(result.requiredControls.length).toBeGreaterThan(0);
  });

  it("includes recommendedNextStep", () => {
    const result = classifyAiUseCase({ description: "Simple task" });
    expect(typeof result.recommendedNextStep).toBe("string");
    expect(result.recommendedNextStep.length).toBeGreaterThan(0);
  });
});

import { describe, it, expect, beforeAll } from "vitest";
import path from "path";
import { fileURLToPath } from "url";
import { loadDocuments } from "../../src/knowledge/load-documents.js";
import { buildIndex } from "../../src/knowledge/build-index.js";
import { buildContextPack } from "../../src/tools/build-context-pack.js";
import type { KnowledgeIndex } from "../../src/knowledge/types.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FIXTURE_DOCS = path.resolve(__dirname, "../fixtures/docs");

let index: KnowledgeIndex;

beforeAll(() => {
  const docs = loadDocuments(FIXTURE_DOCS);
  index = buildIndex(docs);
});

describe("buildContextPack", () => {
  it("returns a context pack for a feature task", () => {
    const result = buildContextPack(index, { taskType: "feature" });
    expect(result.contextPack).toBeDefined();
    expect(result.contextPack.title).toContain("feature");
    expect(Array.isArray(result.contextPack.rules)).toBe(true);
    expect(result.contextPack.rules.length).toBeGreaterThan(0);
  });

  it("includes warnings for high-risk tasks", () => {
    const result = buildContextPack(index, { taskType: "security-review", riskLevel: "high" });
    expect(result.contextPack.warnings.length).toBeGreaterThan(0);
    expect(result.contextPack.warnings.some((w) => /high.risk|human approval/i.test(w))).toBe(true);
  });

  it("includes checklist when requested", () => {
    const result = buildContextPack(index, {
      taskType: "accessibility-review",
      includeChecklists: true,
    });
    expect(Array.isArray(result.contextPack.checklist)).toBe(true);
    expect(result.contextPack.checklist!.length).toBeGreaterThan(0);
  });

  it("does not include checklist by default", () => {
    const result = buildContextPack(index, { taskType: "feature" });
    expect(result.contextPack.checklist).toBeUndefined();
  });

  it("returns standards and controls arrays", () => {
    const result = buildContextPack(index, { taskType: "pr-review" });
    expect(Array.isArray(result.contextPack.standards)).toBe(true);
    expect(Array.isArray(result.contextPack.controls)).toBe(true);
  });

  it("throws on invalid taskType", () => {
    expect(() => buildContextPack(index, { taskType: "invalid_task" })).toThrow();
  });
});

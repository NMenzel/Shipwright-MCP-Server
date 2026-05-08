import { describe, it, expect, beforeAll } from "vitest";
import path from "path";
import { fileURLToPath } from "url";
import { loadDocuments } from "../../src/knowledge/load-documents.js";
import { buildIndex } from "../../src/knowledge/build-index.js";
import { searchKnowledge } from "../../src/tools/search-knowledge.js";
import type { KnowledgeIndex } from "../../src/knowledge/types.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FIXTURE_DOCS = path.resolve(__dirname, "../fixtures/docs");

let index: KnowledgeIndex;

beforeAll(() => {
  const docs = loadDocuments(FIXTURE_DOCS);
  index = buildIndex(docs);
});

describe("searchKnowledge tool", () => {
  it("returns results for a matching query", () => {
    const result = searchKnowledge(index, { query: "testing" });
    expect(Array.isArray(result.results)).toBe(true);
    expect(result.results.length).toBeGreaterThan(0);
  });

  it("each result has required fields and no filesystem path", () => {
    const result = searchKnowledge(index, { query: "test" });
    for (const r of result.results) {
      expect(typeof r.id).toBe("string");
      expect(typeof r.title).toBe("string");
      expect(typeof r.uri).toBe("string");
      expect(typeof r.score).toBe("number");
      expect(Array.isArray(r.tags)).toBe(true);
      expect((r as Record<string, unknown>).path).toBeUndefined();
    }
  });

  it("respects the limit parameter", () => {
    const result = searchKnowledge(index, { query: "test", limit: 1 });
    expect(result.results.length).toBeLessThanOrEqual(1);
  });

  it("filters by type", () => {
    const result = searchKnowledge(index, { query: "test", type: "control" });
    for (const r of result.results) {
      expect(r.type).toBe("control");
    }
  });

  it("throws for empty query", () => {
    expect(() => searchKnowledge(index, { query: "" })).toThrow();
  });

  it("throws for limit over 20", () => {
    expect(() => searchKnowledge(index, { query: "test", limit: 25 })).toThrow();
  });

  it("throws for query that tokenizes to nothing", () => {
    expect(() => searchKnowledge(index, { query: "..." })).toThrow("no searchable terms");
  });
});

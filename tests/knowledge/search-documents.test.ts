import { describe, it, expect, beforeAll } from "vitest";
import path from "path";
import { fileURLToPath } from "url";
import { loadDocuments } from "../../src/knowledge/load-documents.js";
import { buildIndex } from "../../src/knowledge/build-index.js";
import { searchDocuments } from "../../src/knowledge/search-documents.js";
import type { KnowledgeIndex } from "../../src/knowledge/types.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FIXTURE_DOCS = path.resolve(__dirname, "../fixtures/docs");

let index: KnowledgeIndex;

beforeAll(() => {
  const docs = loadDocuments(FIXTURE_DOCS);
  index = buildIndex(docs);
});

describe("searchDocuments", () => {
  it("returns results for a matching query", () => {
    const results = searchDocuments(index, "testing");
    expect(results.length).toBeGreaterThan(0);
  });

  it("returns results ordered by score descending", () => {
    const results = searchDocuments(index, "testing");
    for (let i = 1; i < results.length; i++) {
      expect(results[i - 1].score).toBeGreaterThanOrEqual(results[i].score);
    }
  });

  it("respects the limit option", () => {
    const results = searchDocuments(index, "test", { limit: 1 });
    expect(results.length).toBeLessThanOrEqual(1);
  });

  it("filters by document type", () => {
    const results = searchDocuments(index, "test", { type: "control" });
    for (const r of results) {
      expect(r.document.type).toBe("control");
    }
  });

  it("filters by tags", () => {
    const results = searchDocuments(index, "example", { tags: ["testing"] });
    for (const r of results) {
      expect(r.document.tags).toContain("testing");
    }
  });

  it("returns an excerpt from matching content", () => {
    const results = searchDocuments(index, "deterministic");
    expect(results.length).toBeGreaterThan(0);
    expect(results[0].excerpt).toBeTruthy();
  });

  it("returns empty array for no matches", () => {
    const results = searchDocuments(index, "xyzzy_no_match_12345");
    expect(results).toEqual([]);
  });
});

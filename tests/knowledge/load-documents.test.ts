import { describe, it, expect } from "vitest";
import path from "path";
import { fileURLToPath } from "url";
import { loadDocuments } from "../../src/knowledge/load-documents.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FIXTURE_DOCS = path.resolve(__dirname, "../fixtures/docs");

describe("loadDocuments", () => {
  it("loads markdown documents from docs directory", () => {
    const docs = loadDocuments(FIXTURE_DOCS);
    expect(docs.length).toBeGreaterThanOrEqual(2);
  });

  it("assigns stable ai-lab:// URIs", () => {
    const docs = loadDocuments(FIXTURE_DOCS);
    for (const doc of docs) {
      expect(doc.uri).toMatch(/^ai-lab:\/\//);
    }
  });

  it("parses frontmatter from documents", () => {
    const docs = loadDocuments(FIXTURE_DOCS);
    const standard = docs.find((d) => d.id === "standard.test-standard");
    expect(standard).toBeDefined();
    expect(standard?.title).toBe("Test Standard");
    expect(standard?.type).toBe("standard");
    expect(standard?.tags).toContain("testing");
  });

  it("handles documents with no frontmatter gracefully", () => {
    const docs = loadDocuments(FIXTURE_DOCS);
    const noFm = docs.find((d) => d.path.includes("no-frontmatter"));
    expect(noFm).toBeDefined();
    expect(noFm?.title).toBeTruthy();
    expect(noFm?.content).toBeTruthy();
  });

  it("infers document type from directory path", () => {
    const docs = loadDocuments(FIXTURE_DOCS);
    const control = docs.find((d) => d.path.includes("controls"));
    expect(control?.type).toBe("control");
  });

  it("returns empty array for non-existent directory", () => {
    const docs = loadDocuments(path.join(FIXTURE_DOCS, "nonexistent"));
    expect(docs).toEqual([]);
  });

  it("all documents have unique URIs", () => {
    const docs = loadDocuments(FIXTURE_DOCS);
    const uris = docs.map((d) => d.uri);
    expect(new Set(uris).size).toBe(uris.length);
  });

  it("URI contains full slug path, not just filename stem", () => {
    const docs = loadDocuments(FIXTURE_DOCS);
    const standard = docs.find((d) => d.id === "standard.test-standard");
    expect(standard?.uri).toBe("ai-lab://standard/standards/test-standard");
  });
});

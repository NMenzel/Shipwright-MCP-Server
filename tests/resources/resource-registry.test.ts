import { describe, it, expect, beforeAll } from "vitest";
import path from "path";
import { fileURLToPath } from "url";
import { loadDocuments } from "../../src/knowledge/load-documents.js";
import { buildIndex } from "../../src/knowledge/build-index.js";
import { buildResourceList, resolveResource } from "../../src/resources/resource-registry.js";
import type { KnowledgeIndex } from "../../src/knowledge/types.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FIXTURE_DOCS = path.resolve(__dirname, "../fixtures/docs");

let index: KnowledgeIndex;

beforeAll(() => {
  const docs = loadDocuments(FIXTURE_DOCS);
  index = buildIndex(docs);
});

describe("buildResourceList", () => {
  it("returns a resource for each document", () => {
    const resources = buildResourceList(index);
    expect(resources.length).toBe(index.documents.length);
  });

  it("creates ai-lab:// URIs", () => {
    const resources = buildResourceList(index);
    for (const r of resources) {
      expect(r.uri).toMatch(/^ai-lab:\/\//);
    }
  });

  it("sets mimeType to text/markdown", () => {
    const resources = buildResourceList(index);
    for (const r of resources) {
      expect(r.mimeType).toBe("text/markdown");
    }
  });
});

describe("resolveResource", () => {
  it("resolves a known URI to its document", () => {
    const doc = index.documents.find((d) => d.id === "standard.test-standard");
    expect(doc).toBeDefined();
    const resolved = resolveResource(index, doc!.uri);
    expect(resolved?.id).toBe("standard.test-standard");
  });

  it("resource names are human-readable titles, not raw URIs", () => {
    const resources = buildResourceList(index);
    for (const r of resources) {
      expect(r.name).not.toMatch(/^ai-lab:\/\//);
    }
  });

  it("returns undefined for an unknown URI", () => {
    const resolved = resolveResource(index, "ai-lab://standard/does-not-exist");
    expect(resolved).toBeUndefined();
  });
});

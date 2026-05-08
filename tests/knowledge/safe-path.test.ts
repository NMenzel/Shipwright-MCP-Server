import { describe, it, expect } from "vitest";
import path from "path";
import { fileURLToPath } from "url";
import { isSafePath } from "../../src/knowledge/safe-path.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FIXTURE_DOCS = path.resolve(__dirname, "../fixtures/docs");

describe("isSafePath", () => {
  it("allows markdown files within docs root", () => {
    const filePath = path.join(FIXTURE_DOCS, "standards", "test-standard.md");
    expect(isSafePath(FIXTURE_DOCS, filePath)).toBe(true);
  });

  it("allows json files within docs root", () => {
    const filePath = path.join(FIXTURE_DOCS, "test.json");
    expect(isSafePath(FIXTURE_DOCS, filePath)).toBe(true);
  });

  it("blocks path traversal outside docs root", () => {
    const filePath = path.join(FIXTURE_DOCS, "..", "..", "src", "index.ts");
    expect(isSafePath(FIXTURE_DOCS, filePath)).toBe(false);
  });

  it("blocks hidden files", () => {
    const filePath = path.join(FIXTURE_DOCS, ".env");
    expect(isSafePath(FIXTURE_DOCS, filePath)).toBe(false);
  });

  it("blocks .git files", () => {
    const filePath = path.join(FIXTURE_DOCS, ".git", "config");
    expect(isSafePath(FIXTURE_DOCS, filePath)).toBe(false);
  });

  it("blocks node_modules", () => {
    const filePath = path.join(FIXTURE_DOCS, "node_modules", "pkg", "index.md");
    expect(isSafePath(FIXTURE_DOCS, filePath)).toBe(false);
  });

  it("blocks unsupported extensions", () => {
    const filePath = path.join(FIXTURE_DOCS, "standards", "file.ts");
    expect(isSafePath(FIXTURE_DOCS, filePath)).toBe(false);
  });

  it("blocks build output", () => {
    const filePath = path.join(FIXTURE_DOCS, "build", "index.md");
    expect(isSafePath(FIXTURE_DOCS, filePath)).toBe(false);
  });

  it("does NOT block a directory named 'builder'", () => {
    const filePath = path.join(FIXTURE_DOCS, "builder", "guide.md");
    expect(isSafePath(FIXTURE_DOCS, filePath)).toBe(true);
  });
});

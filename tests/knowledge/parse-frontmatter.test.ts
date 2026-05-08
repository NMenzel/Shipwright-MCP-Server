import { describe, it, expect } from "vitest";
import { parseFrontmatter } from "../../src/knowledge/parse-frontmatter.js";

describe("parseFrontmatter", () => {
  it("parses complete frontmatter", () => {
    const raw = `---
id: standard.example
title: Example Standard
description: An example.
type: standard
status: source-informed
validation_status: source-informed
risk_level: medium
owner: engineering
tags:
  - example
  - testing
related:
  - control.test
updated: 2026-05-08
---

# Content here
`;
    const result = parseFrontmatter(raw, "standards/example");
    expect(result.id).toBe("standard.example");
    expect(result.title).toBe("Example Standard");
    expect(result.type).toBe("standard");
    expect(result.status).toBe("source-informed");
    expect(result.riskLevel).toBe("medium");
    expect(result.tags).toEqual(["example", "testing"]);
    expect(result.related).toEqual(["control.test"]);
    expect(result.content).toBe("# Content here");
  });

  it("falls back gracefully when frontmatter is missing", () => {
    const raw = "# Just content\n\nNo frontmatter here.";
    const result = parseFrontmatter(raw, "standards/fallback-slug");
    expect(result.id).toBe("standards/fallback-slug");
    expect(result.title).toBe("standards/fallback-slug");
    expect(result.type).toBe("standard");
    expect(result.tags).toEqual([]);
    expect(result.related).toEqual([]);
    expect(result.content).toContain("No frontmatter here");
  });

  it("defaults to draft validation_status when not specified", () => {
    const raw = "---\ntitle: Minimal\n---\nContent";
    const result = parseFrontmatter(raw, "minimal");
    expect(result.validationStatus).toBe("draft");
  });

  it("ignores invalid type values and defaults to standard", () => {
    const raw = "---\ntype: unknown_type\ntitle: Test\n---\nContent";
    const result = parseFrontmatter(raw, "test");
    expect(result.type).toBe("standard");
  });

  it("ignores invalid risk_level values", () => {
    const raw = "---\nrisk_level: extreme\ntitle: Test\n---\nContent";
    const result = parseFrontmatter(raw, "test");
    expect(result.riskLevel).toBeUndefined();
  });
});

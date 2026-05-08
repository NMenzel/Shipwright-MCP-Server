import { z } from "zod";
import type { KnowledgeIndex } from "../knowledge/types.js";
import { searchDocuments } from "../knowledge/search-documents.js";

export const GetControlSetSchema = z.object({
  topic: z.string().min(1, "topic is required"),
  riskLevel: z.enum(["low", "medium", "high", "critical"]).optional(),
});

export function getControlSet(index: KnowledgeIndex, rawInput: unknown) {
  const input = GetControlSetSchema.parse(rawInput);

  const results = searchDocuments(index, input.topic, { type: "control", limit: 10 });

  if (results.length === 0) {
    return { controls: [] };
  }

  const filtered = input.riskLevel
    ? results.filter(
        (r) =>
          !r.document.riskLevel ||
          severityOrder(r.document.riskLevel) >= severityOrder(input.riskLevel!)
      )
    : results;

  return {
    controls: filtered.map((r) => ({
      id: r.document.id,
      title: r.document.title,
      requirement: r.document.description ?? r.document.content.split("\n")[0] ?? "",
      severity: r.document.riskLevel,
      sourceStatus: r.document.validationStatus ?? "draft",
      uri: r.document.uri,
    })),
  };
}

function severityOrder(level: string): number {
  return { low: 1, medium: 2, high: 3, critical: 4 }[level] ?? 0;
}

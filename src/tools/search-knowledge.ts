import { z } from "zod";
import type { KnowledgeIndex } from "../knowledge/types.js";
import { searchDocuments } from "../knowledge/search-documents.js";

export const SearchKnowledgeSchema = z.object({
  query: z.string().min(1, "query is required"),
  type: z
    .enum(["research", "standard", "control", "playbook", "prompt", "validation", "blueprint"])
    .optional(),
  tags: z.array(z.string()).optional(),
  limit: z.number().int().min(1).max(20).default(10),
});

export function searchKnowledge(index: KnowledgeIndex, rawInput: unknown) {
  const input = SearchKnowledgeSchema.parse(rawInput);
  const results = searchDocuments(index, input.query, {
    type: input.type,
    tags: input.tags,
    limit: input.limit,
  });

  return {
    results: results.map((r) => ({
      id: r.document.id,
      title: r.document.title,
      description: r.document.description,
      type: r.document.type,
      uri: r.document.uri,
      path: r.document.path,
      tags: r.document.tags,
      score: r.score,
      excerpt: r.excerpt,
    })),
  };
}

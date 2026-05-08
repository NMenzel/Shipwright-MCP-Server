import type { KnowledgeDocument, KnowledgeIndex, SearchResult, DocumentType } from "./types.js";

function tokenize(text: string): string[] {
  return text.toLowerCase().split(/\W+/).filter(Boolean);
}

function scoreDocument(doc: KnowledgeDocument, queryTokens: string[]): number {
  let score = 0;
  const titleTokens = tokenize(doc.title);
  const descTokens = doc.description ? tokenize(doc.description) : [];
  const tagTokens = doc.tags.flatMap(tokenize);
  const contentTokens = tokenize(doc.content.slice(0, 2000));

  for (const qt of queryTokens) {
    if (titleTokens.some((t) => t === qt)) score += 10;
    if (descTokens.some((t) => t === qt)) score += 5;
    if (tagTokens.some((t) => t === qt)) score += 4;
    if (doc.id.toLowerCase().includes(qt)) score += 3;
    if (doc.slug.toLowerCase().includes(qt)) score += 3;
    if (contentTokens.some((t) => t === qt)) score += 1;
  }

  return score;
}

function extractExcerpt(content: string, queryTokens: string[]): string {
  const lines = content.split("\n").filter(Boolean);
  for (const line of lines) {
    const lower = line.toLowerCase();
    if (queryTokens.some((qt) => lower.includes(qt))) {
      return line.slice(0, 200);
    }
  }
  return lines[0]?.slice(0, 200) ?? "";
}

export interface SearchOptions {
  type?: DocumentType;
  tags?: string[];
  limit?: number;
}

export function searchDocuments(
  index: KnowledgeIndex,
  query: string,
  options: SearchOptions = {}
): SearchResult[] {
  const { type, tags, limit = 10 } = options;
  const queryTokens = tokenize(query);

  if (queryTokens.length === 0) {
    throw new Error("Search query contains no searchable terms");
  }

  let candidates = index.documents;

  if (type) {
    candidates = candidates.filter((d) => d.type === type);
  }

  if (tags && tags.length > 0) {
    candidates = candidates.filter((d) =>
      tags.some((tag) => d.tags.map((t) => t.toLowerCase()).includes(tag.toLowerCase()))
    );
  }

  const scored: SearchResult[] = candidates
    .map((doc) => ({
      document: doc,
      score: scoreDocument(doc, queryTokens),
      excerpt: extractExcerpt(doc.content, queryTokens),
    }))
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, Math.min(limit, 20));

  return scored;
}

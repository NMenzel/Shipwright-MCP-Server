import type { KnowledgeDocument, KnowledgeIndex, DocumentType } from "./types.js";

export function buildIndex(documents: KnowledgeDocument[]): KnowledgeIndex {
  const byId = new Map<string, KnowledgeDocument>();
  const byUri = new Map<string, KnowledgeDocument>();
  const byType = new Map<DocumentType, KnowledgeDocument[]>();
  const bySlug = new Map<string, KnowledgeDocument>();

  for (const doc of documents) {
    byId.set(doc.id, doc);
    byUri.set(doc.uri, doc);
    bySlug.set(doc.slug, doc);

    const existing = byType.get(doc.type) ?? [];
    existing.push(doc);
    byType.set(doc.type, existing);
  }

  return { documents, byId, byUri, byType, bySlug };
}

import type { KnowledgeDocument, KnowledgeIndex, DocumentType } from "./types.js";
import { logger } from "../logging/logger.js";

export function buildIndex(documents: KnowledgeDocument[]): KnowledgeIndex {
  const byId = new Map<string, KnowledgeDocument>();
  const byUri = new Map<string, KnowledgeDocument>();
  const byType = new Map<DocumentType, KnowledgeDocument[]>();
  const bySlug = new Map<string, KnowledgeDocument>();

  for (const doc of documents) {
    if (byId.has(doc.id)) logger.warn(`Duplicate document id: ${doc.id}`);
    if (byUri.has(doc.uri)) logger.warn(`Duplicate document URI: ${doc.uri} (${doc.path})`);
    if (bySlug.has(doc.slug)) logger.warn(`Duplicate document slug: ${doc.slug}`);
    byId.set(doc.id, doc);
    byUri.set(doc.uri, doc);
    bySlug.set(doc.slug, doc);

    const existing = byType.get(doc.type) ?? [];
    existing.push(doc);
    byType.set(doc.type, existing);
  }

  return { documents, byId, byUri, byType, bySlug };
}

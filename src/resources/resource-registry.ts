import type { KnowledgeIndex, KnowledgeDocument } from "../knowledge/types.js";

export interface ResourceMeta {
  uri: string;
  name: string;
  description?: string;
  mimeType: string;
}

export function buildResourceList(index: KnowledgeIndex): ResourceMeta[] {
  return index.documents.map((doc) => ({
    uri: doc.uri,
    name: doc.title,
    description: doc.description,
    mimeType: "text/markdown",
  }));
}

export function resolveResource(
  index: KnowledgeIndex,
  uri: string
): KnowledgeDocument | undefined {
  return index.byUri.get(uri);
}

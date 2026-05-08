import { z } from "zod";
import type { KnowledgeIndex } from "../knowledge/types.js";

export const GetStandardSchema = z.object({
  idOrSlug: z.string().min(1, "idOrSlug is required"),
});

export function getStandard(index: KnowledgeIndex, rawInput: unknown) {
  const { idOrSlug } = GetStandardSchema.parse(rawInput);

  const doc =
    index.byId.get(idOrSlug) ??
    index.bySlug.get(idOrSlug) ??
    index.documents.find(
      (d) =>
        d.type === "standard" &&
        (d.slug.endsWith(idOrSlug) || d.title.toLowerCase().includes(idOrSlug.toLowerCase()))
    );

  if (!doc) {
    throw new Error(`No standard found for: ${idOrSlug}`);
  }

  return {
    standard: {
      id: doc.id,
      title: doc.title,
      uri: doc.uri,
      validationStatus: doc.validationStatus ?? "draft",
      content: doc.content,
      relatedControls: doc.related.filter((r) => r.startsWith("control.")),
      relatedPrompts: doc.related.filter((r) => r.startsWith("prompt.")),
    },
  };
}

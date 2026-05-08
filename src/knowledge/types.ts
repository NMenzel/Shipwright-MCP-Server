export type DocumentType =
  | "research"
  | "standard"
  | "control"
  | "playbook"
  | "prompt"
  | "validation"
  | "blueprint";

export type ValidationStatus =
  | "draft"
  | "source-informed"
  | "internally-reviewed"
  | "expert-reviewed"
  | "deprecated";

export type RiskLevel = "low" | "medium" | "high" | "critical";

export interface KnowledgeDocument {
  id: string;
  title: string;
  description?: string;
  type: DocumentType;
  status?: ValidationStatus;
  validationStatus?: string;
  riskLevel?: RiskLevel;
  owner?: string;
  tags: string[];
  related: string[];
  slug: string;
  uri: string;
  path: string;
  updated?: string;
  content: string;
}

export interface KnowledgeIndex {
  documents: KnowledgeDocument[];
  byId: Map<string, KnowledgeDocument>;
  byUri: Map<string, KnowledgeDocument>;
  byType: Map<DocumentType, KnowledgeDocument[]>;
  bySlug: Map<string, KnowledgeDocument>;
}

export interface SearchResult {
  document: KnowledgeDocument;
  score: number;
  excerpt: string;
}

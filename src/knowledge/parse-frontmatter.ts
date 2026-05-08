import matter from "gray-matter";
import type { DocumentType, RiskLevel, ValidationStatus } from "./types.js";

const VALID_TYPES: DocumentType[] = [
  "research", "standard", "control", "playbook", "prompt", "validation", "blueprint",
];

const VALID_STATUSES: ValidationStatus[] = [
  "draft", "source-informed", "internally-reviewed", "expert-reviewed", "deprecated",
];

const VALID_RISK_LEVELS: RiskLevel[] = ["low", "medium", "high", "critical"];

export interface ParsedDocument {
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
  updated?: string;
  content: string;
}

export function parseFrontmatter(raw: string, fallbackSlug: string): ParsedDocument {
  const { data, content } = matter(raw);

  const type: DocumentType = VALID_TYPES.includes(data.type) ? data.type : "standard";
  const status: ValidationStatus | undefined = VALID_STATUSES.includes(data.status)
    ? data.status
    : undefined;
  const riskLevel: RiskLevel | undefined = VALID_RISK_LEVELS.includes(data.risk_level)
    ? data.risk_level
    : undefined;

  const tags: string[] = Array.isArray(data.tags) ? data.tags.map(String) : [];
  const related: string[] = Array.isArray(data.related) ? data.related.map(String) : [];

  return {
    id: typeof data.id === "string" ? data.id : fallbackSlug,
    title: typeof data.title === "string" ? data.title : fallbackSlug,
    description: typeof data.description === "string" ? data.description : undefined,
    type,
    status,
    validationStatus:
      typeof data.validation_status === "string" ? data.validation_status : status ?? "draft",
    riskLevel,
    owner: typeof data.owner === "string" ? data.owner : undefined,
    tags,
    related,
    updated: typeof data.updated === "string" ? data.updated : undefined,
    content: content.trim(),
  };
}

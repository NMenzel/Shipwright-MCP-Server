import fs from "fs";
import path from "path";
import { isSafePath } from "./safe-path.js";
import { parseFrontmatter } from "./parse-frontmatter.js";
import type { KnowledgeDocument, DocumentType } from "./types.js";
import { logger } from "../logging/logger.js";

function slugFromPath(docsRoot: string, filePath: string): string {
  const relative = path.relative(docsRoot, filePath);
  return relative
    .replace(/\\/g, "/")
    .replace(/\.md$/, "")
    .replace(/\.json$/, "");
}

function typeFromPath(filePath: string): DocumentType | undefined {
  const normalized = filePath.replace(/\\/g, "/");
  if (normalized.includes("/standards/")) return "standard";
  if (normalized.includes("/controls/")) return "control";
  if (normalized.includes("/playbooks/")) return "playbook";
  if (normalized.includes("/prompt-library/")) return "prompt";
  if (normalized.includes("/validation/")) return "validation";
  if (normalized.includes("/research/")) return "research";
  if (normalized.includes("/blueprint/")) return "blueprint";
  return undefined;
}

function collectFiles(dir: string, docsRoot: string): string[] {
  const results: string[] = [];
  if (!fs.existsSync(dir)) return results;

  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectFiles(fullPath, docsRoot));
    } else if (isSafePath(docsRoot, fullPath)) {
      results.push(fullPath);
    }
  }
  return results;
}

export function loadDocuments(docsRoot: string): KnowledgeDocument[] {
  const files = collectFiles(docsRoot, docsRoot);
  const documents: KnowledgeDocument[] = [];

  for (const filePath of files) {
    try {
      const raw = fs.readFileSync(filePath, "utf-8");
      const slug = slugFromPath(docsRoot, filePath);
      const parsed = parseFrontmatter(raw, slug);

      const pathType = typeFromPath(filePath);
      const type = pathType ?? parsed.type;

      const uri = `ai-lab://${type}/${slug.split("/").pop() ?? slug}`;

      documents.push({
        ...parsed,
        type,
        slug,
        uri,
        path: filePath,
      });
    } catch (err) {
      logger.warn(`Failed to load document: ${filePath}`, err);
    }
  }

  logger.info(`Loaded ${documents.length} documents from ${docsRoot}`);
  return documents;
}

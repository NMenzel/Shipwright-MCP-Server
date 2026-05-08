import path from "path";
import fs from "fs";

const ALLOWED_EXTENSIONS = new Set([".md", ".json"]);
const BLOCKED_SEGMENTS = new Set(["node_modules", "build"]);

export function isSafePath(docsRoot: string, filePath: string): boolean {
  const resolved = path.resolve(filePath);
  const normalizedRoot = path.resolve(docsRoot);

  if (!resolved.startsWith(normalizedRoot + path.sep) && resolved !== normalizedRoot) {
    return false;
  }

  const ext = path.extname(resolved).toLowerCase();
  if (!ALLOWED_EXTENSIONS.has(ext)) {
    return false;
  }

  const relative = path.relative(normalizedRoot, resolved);
  const parts = relative.split(path.sep);
  for (const part of parts) {
    if (part.startsWith(".") || BLOCKED_SEGMENTS.has(part)) {
      return false;
    }
  }

  return true;
}

export function docsRootExists(docsRoot: string): boolean {
  return fs.existsSync(docsRoot);
}

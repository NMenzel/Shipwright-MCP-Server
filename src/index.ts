import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import path from "path";
import { fileURLToPath } from "url";
import { loadDocuments } from "./knowledge/load-documents.js";
import { buildIndex } from "./knowledge/build-index.js";
import { docsRootExists } from "./knowledge/safe-path.js";
import { createServer } from "./server/create-server.js";
import { logger } from "./logging/logger.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function main() {
  const docsRoot = process.env.DOCS_ROOT ?? path.resolve(__dirname, "../docs");

  if (!docsRootExists(docsRoot)) {
    logger.warn(`Docs directory not found at ${docsRoot}. Server will start with empty knowledge base.`);
  }

  logger.info(`Loading documents from: ${docsRoot}`);
  const documents = docsRootExists(docsRoot) ? loadDocuments(docsRoot) : [];
  const index = buildIndex(documents);

  logger.info(`Knowledge index built: ${index.documents.length} documents`);

  const server = createServer(index);
  const transport = new StdioServerTransport();

  await server.connect(transport);
  logger.info("Shipwright MCP Server running on stdio");
}

main().catch((err) => {
  logger.error("Fatal error starting server", err);
  process.exit(1);
});

import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import type { KnowledgeIndex } from "../knowledge/types.js";
import { buildResourceList, resolveResource } from "../resources/resource-registry.js";
import { logger } from "../logging/logger.js";

export function registerResources(server: McpServer, index: KnowledgeIndex) {
  const resources = buildResourceList(index);

  for (const meta of resources) {
    server.registerResource(
      meta.name,
      meta.uri,
      {
        title: meta.name,
        description: meta.description,
        mimeType: meta.mimeType,
      },
      async (uri) => {
        const doc = resolveResource(index, uri.href);
        if (!doc) {
          logger.warn(`Resource not found: ${uri.href}`);
          throw new Error(`Resource not found: ${uri.href}`);
        }
        return {
          contents: [
            {
              uri: uri.href,
              mimeType: "text/markdown",
              text: doc.content,
            },
          ],
        };
      }
    );
  }

  logger.info(`Registered ${resources.length} resources`);
}

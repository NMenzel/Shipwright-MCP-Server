import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import type { KnowledgeIndex } from "../knowledge/types.js";
import { registerTools } from "./register-tools.js";
import { registerResources } from "./register-resources.js";
import { registerPrompts } from "./register-prompts.js";

export function createServer(index: KnowledgeIndex): McpServer {
  const server = new McpServer({
    name: "shipwright-mcp-server",
    version: "1.0.0",
  });

  registerResources(server, index);
  registerTools(server, index);
  registerPrompts(server);

  return server;
}

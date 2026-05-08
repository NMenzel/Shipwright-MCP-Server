import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import type { KnowledgeIndex } from "../knowledge/types.js";
import { searchKnowledge, SearchKnowledgeSchema } from "../tools/search-knowledge.js";
import { getStandard, GetStandardSchema } from "../tools/get-standard.js";
import { getControlSet, GetControlSetSchema } from "../tools/get-control-set.js";
import { getReviewChecklist, GetReviewChecklistSchema } from "../tools/get-review-checklist.js";
import { getPromptTemplate, GetPromptTemplateSchema } from "../tools/get-prompt-template.js";
import { classifyAiUseCase, ClassifyAiUseCaseSchema } from "../tools/classify-ai-use-case.js";
import { buildContextPack, BuildContextPackSchema } from "../tools/build-context-pack.js";
import { getAgentPermissionModel, GetAgentPermissionModelSchema } from "../tools/get-agent-permission-model.js";
import { getTokenOptimizationGuidance, GetTokenOptimizationGuidanceSchema } from "../tools/get-token-optimization-guidance.js";
import { getAccessibilityReviewGuidance, GetAccessibilityReviewGuidanceSchema } from "../tools/get-accessibility-review-guidance.js";

function toContent(data: unknown): { content: Array<{ type: "text"; text: string }> } {
  return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] };
}

function safeRun<T>(fn: () => T): { content: Array<{ type: "text"; text: string }>; isError?: boolean } {
  try {
    return toContent(fn());
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    return { content: [{ type: "text", text: `Error: ${message}` }], isError: true };
  }
}

export function registerTools(server: McpServer, index: KnowledgeIndex) {
  server.registerTool(
    "search_knowledge",
    {
      description: "Search the Shipwright engineering knowledge base by query, type, or tags",
      inputSchema: {
        query: z.string().min(1).describe("Search query"),
        type: z.enum(["research", "standard", "control", "playbook", "prompt", "validation", "blueprint"]).optional().describe("Filter by document type"),
        tags: z.array(z.string()).optional().describe("Filter by tags"),
        limit: z.number().int().min(1).max(20).default(10).describe("Maximum results to return"),
      },
    },
    (args) => safeRun(() => searchKnowledge(index, args))
  );

  server.registerTool(
    "get_standard",
    {
      description: "Retrieve a specific engineering standard by ID or slug",
      inputSchema: {
        idOrSlug: z.string().min(1).describe("Standard ID or slug (e.g. 'responsible-ai-usage', 'token-optimization')"),
      },
    },
    (args) => safeRun(() => getStandard(index, args))
  );

  server.registerTool(
    "get_control_set",
    {
      description: "Retrieve controls for a task, risk area, or use-case category",
      inputSchema: {
        topic: z.string().min(1).describe("Topic to retrieve controls for (e.g. 'prompt injection', 'human in the loop')"),
        riskLevel: z.enum(["low", "medium", "high", "critical"]).optional().describe("Minimum risk level filter"),
      },
    },
    (args) => safeRun(() => getControlSet(index, args))
  );

  server.registerTool(
    "get_review_checklist",
    {
      description: "Return a checklist for a specific review type",
      inputSchema: {
        reviewType: z.enum(["ai-pr-review", "security-review", "accessibility-review", "architecture-review", "token-optimization-review"]).describe("Type of review"),
      },
    },
    (args) => safeRun(() => getReviewChecklist(index, args))
  );

  server.registerTool(
    "get_prompt_template",
    {
      description: "Retrieve a reusable prompt template from the Shipwright prompt library",
      inputSchema: {
        task: z.enum(["implementation-plan", "coding", "refactoring", "pr-review", "security-review", "accessibility-review", "architecture-review", "debugging", "token-optimized", "clarification", "assumption-challenge"]).describe("Task type to get prompt for"),
      },
    },
    (args) => safeRun(() => getPromptTemplate(index, args))
  );

  server.registerTool(
    "classify_ai_use_case",
    {
      description: "Classify an AI use case as allowed, restricted, or prohibited",
      inputSchema: {
        description: z.string().min(1).describe("Description of the AI use case"),
        dataTypes: z.array(z.string()).optional().describe("Types of data involved"),
        toolAccess: z.array(z.string()).optional().describe("Tools the AI agent would have access to"),
        canWriteToRepo: z.boolean().optional().describe("Whether AI can write to the repository"),
        canAccessCustomerData: z.boolean().optional().describe("Whether AI can access customer data"),
        canDeploy: z.boolean().optional().describe("Whether AI can trigger deployments"),
        canSendExternalMessages: z.boolean().optional().describe("Whether AI can send external messages"),
      },
    },
    (args) => safeRun(() => classifyAiUseCase(args))
  );

  server.registerTool(
    "build_context_pack",
    {
      description: "Build a compact context pack for an AI coding task with relevant standards, controls, and checklists",
      inputSchema: {
        taskType: z.enum(["feature", "bugfix", "refactor", "pr-review", "security-review", "accessibility-review", "architecture-review"]).describe("Type of task"),
        technologies: z.array(z.string()).optional().describe("Technologies involved"),
        riskLevel: z.enum(["low", "medium", "high", "critical"]).optional().describe("Task risk level"),
        includePrompts: z.boolean().optional().describe("Include prompt templates in the pack"),
        includeChecklists: z.boolean().optional().describe("Include checklist items in the pack"),
      },
    },
    (args) => safeRun(() => buildContextPack(index, args))
  );

  server.registerTool(
    "get_agent_permission_model",
    {
      description: "Return the Shipwright agent permission model and level recommendations",
      inputSchema: {
        requestedCapabilities: z.array(z.string()).optional().describe("Capabilities the agent is requesting"),
      },
    },
    (args) => safeRun(() => getAgentPermissionModel(args))
  );

  server.registerTool(
    "get_token_optimization_guidance",
    {
      description: "Return token optimization guidance based on task type and risk level",
      inputSchema: {
        taskType: z.string().min(1).describe("Type of task (e.g. 'debugging', 'security review', 'refactoring')"),
        riskLevel: z.enum(["low", "medium", "high", "critical"]).optional().describe("Risk level of the task"),
      },
    },
    (args) => safeRun(() => getTokenOptimizationGuidance(args))
  );

  server.registerTool(
    "get_accessibility_review_guidance",
    {
      description: "Return accessibility review guidance for UI component work",
      inputSchema: {
        componentType: z.string().optional().describe("Type of component (button, form, modal, nav, table, image)"),
        flowType: z.string().optional().describe("Type of user flow (checkout, onboarding, etc.)"),
        standard: z.enum(["WCAG2.2AA", "EN301549", "BFSG", "general"]).optional().describe("Accessibility standard to check against"),
      },
    },
    (args) => safeRun(() => getAccessibilityReviewGuidance(args))
  );
}

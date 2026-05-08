import { z } from "zod";

export const GetAgentPermissionModelSchema = z.object({
  requestedCapabilities: z.array(z.string()).optional(),
});

const PERMISSION_MODEL = [
  {
    level: 0,
    name: "Read-Only Suggestions",
    allowed: ["Read files", "Analyze code", "Generate suggestions", "Answer questions"],
    restricted: [],
    prohibited: ["Write any files", "Run shell commands", "Access network"],
    humanApprovalRequired: false,
  },
  {
    level: 1,
    name: "Local File Edits",
    allowed: ["Read files", "Edit local files", "Generate code"],
    restricted: ["Bulk file changes require review"],
    prohibited: ["Commit changes", "Run tests automatically", "Access secrets"],
    humanApprovalRequired: true,
  },
  {
    level: 2,
    name: "Branch Commits",
    allowed: ["Read files", "Edit files", "Create feature branch commits"],
    restricted: ["Must not commit to main/master", "Commit messages must be reviewed"],
    prohibited: ["Push to main", "Merge branches", "Modify CI/CD config"],
    humanApprovalRequired: true,
  },
  {
    level: 3,
    name: "PR Creation",
    allowed: ["All Level 2", "Create pull requests with human-authored description"],
    restricted: ["PR must be reviewed by human before merge", "No auto-merge"],
    prohibited: ["Merge PRs", "Approve PRs", "Modify branch protection rules"],
    humanApprovalRequired: true,
  },
  {
    level: 4,
    name: "Deployment Proposal",
    allowed: ["All Level 3", "Generate deployment plan or runbook"],
    restricted: ["Proposal only; no execution", "Human must execute deployment"],
    prohibited: ["Trigger deployments", "Modify infrastructure", "Access production credentials"],
    humanApprovalRequired: true,
  },
  {
    level: 5,
    name: "Production/Destructive Actions",
    allowed: [],
    restricted: [],
    prohibited: [
      "All production actions",
      "Destructive database operations",
      "Customer data access",
      "Security configuration changes",
      "Unless explicitly approved by authorized human with documented justification",
    ],
    humanApprovalRequired: true,
  },
];

export function getAgentPermissionModel(rawInput: unknown) {
  const input = GetAgentPermissionModelSchema.parse(rawInput);

  let recommendation: string | undefined;

  if (input.requestedCapabilities && input.requestedCapabilities.length > 0) {
    const caps = input.requestedCapabilities.map((c) => c.toLowerCase());

    const hasDeployment = caps.some((c) => /deploy|production|infra/i.test(c));
    const hasMerge = caps.some((c) => /merge|approve.*pr/i.test(c));
    const hasPR = caps.some((c) => /pull.?request|pr.?creation/i.test(c));
    const hasCommit = caps.some((c) => /commit|branch/i.test(c));
    const hasEdit = caps.some((c) => /edit|write|modify/i.test(c));

    if (hasDeployment) {
      recommendation = "Requested capabilities reach Level 4 (Deployment Proposal). All deployment proposals require explicit human execution. Level 5 (actual production actions) is prohibited without documented exceptional approval.";
    } else if (hasMerge) {
      recommendation = "Merge and PR approval capabilities are prohibited at all levels. Humans are always reviewer and merger of record.";
    } else if (hasPR) {
      recommendation = "PR creation is Level 3. Human must review all PRs before merge. Auto-merge is prohibited.";
    } else if (hasCommit) {
      recommendation = "Branch commits are Level 2. Must not commit to main/master. Human reviews before merge.";
    } else if (hasEdit) {
      recommendation = "Local file edits are Level 1. Human reviews all changes before committing.";
    } else {
      recommendation = "Requested capabilities are within Level 0 (Read-Only Suggestions). No human approval required for suggestions alone.";
    }
  }

  return { permissionModel: PERMISSION_MODEL, recommendation };
}

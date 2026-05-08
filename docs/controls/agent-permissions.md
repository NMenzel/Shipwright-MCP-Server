---
id: control.agent-permissions
title: Agent Permissions Control
description: Enforces minimum-privilege permissions for AI agents operating within the Shipwright workflow.
type: control
status: source-informed
validation_status: source-informed
risk_level: high
owner: engineering
tags:
  - agent-permissions
  - permissions
  - governance
related:
  - standard.agent-governance
  - control.human-in-the-loop
updated: 2026-05-08
---

# Agent Permissions Control

## Requirement

AI agents must operate with the minimum permissions necessary for their task.

## Permission Scoping Rules

1. **Read-only by default.** Agents start with read-only access and request elevated permissions only when needed.
2. **Scope to task, not workspace.** File write access should be scoped to the specific files needed, not the entire repository.
3. **No persistent elevated access.** Elevated permissions are granted per-task, not permanently.
4. **Prohibited capabilities cannot be granted.** No approval process grants agents autonomous deploy or merge rights.

## Required Human Approval Before Granting

| Capability | Required Approver |
|-----------|------------------|
| Branch commit | Developer |
| PR creation | Developer + Reviewer |
| Database access (read) | Lead + DPO if PII involved |
| Infrastructure access | Lead + Infra team |
| Production access | Manager + explicit justification |

## Enforcement

Permission grants must be documented in the task audit log. Undocumented permission escalation is a policy violation.

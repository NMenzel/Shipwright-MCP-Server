---
id: standard.agent-governance
title: Agent Governance Standard
description: Governs the capabilities, permission levels, and oversight requirements for AI agents operating within the Shipwright workflow.
type: standard
status: source-informed
validation_status: source-informed
risk_level: high
owner: engineering
tags:
  - agent-governance
  - permissions
  - human-in-the-loop
related:
  - control.human-in-the-loop
  - control.agent-permissions
  - standard.responsible-ai-usage
updated: 2026-05-08
---

# Agent Governance Standard

## Purpose

Define how AI agents are permitted to operate, what capabilities they may hold, and when human approval is required.

## Permission Levels

| Level | Name | Human Approval |
|-------|------|---------------|
| 0 | Read-Only Suggestions | Not required |
| 1 | Local File Edits | Required before commit |
| 2 | Branch Commits | Required before merge |
| 3 | PR Creation | Required before merge |
| 4 | Deployment Proposal | Required before execution |
| 5 | Production/Destructive | Prohibited without explicit authorization |

## Minimum Viable Permissions

Agents must operate at the lowest permission level that enables their task. Requesting higher-level permissions than necessary is prohibited.

## Prohibited Agent Capabilities (Absolute)

- Autonomous production deployments
- Merging or approving pull requests
- Accessing customer data without DPA
- Running arbitrary shell commands in production
- Modifying CI/CD configuration without human review
- Escalating own permissions

## Audit Requirements

All agent actions above Level 0 must be logged with:
- Timestamp
- Agent identifier
- Action taken
- Files/resources affected
- Human who authorized the action

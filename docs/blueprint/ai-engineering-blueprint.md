---
id: blueprint.ai-engineering
title: AI Engineering Standard and Responsible Integration Blueprint
description: Foundation document defining how AI is integrated responsibly into the Shipwright engineering workflow.
type: blueprint
status: source-informed
validation_status: source-informed
risk_level: high
owner: engineering
tags:
  - blueprint
  - governance
  - responsible-ai
  - context-engineering
related:
  - standard.responsible-ai-usage
  - standard.agent-governance
  - playbook.ai-assisted-feature-delivery
updated: 2026-05-08
---

# AI Engineering Standard and Responsible Integration Blueprint

## Vision

Build a disciplined, accountable AI-assisted engineering practice where AI accelerates delivery without eroding quality, security, or human accountability.

## Pillars

### 1. Human Accountability
Every AI-assisted action has a named human who is accountable for the outcome. AI assists; humans decide.

### 2. Validated Context
AI assistants have access to authoritative project standards, controls, and guidelines through this MCP server. Generic AI output is replaced with project-specific, standards-aware guidance.

### 3. Graduated Permissions
AI agents operate at the minimum permission level needed. Higher permissions require explicit human authorization.

### 4. Validation Status Transparency
All AI-generated content carries an explicit validation status. `draft` and `source-informed` outputs are never represented as expert-approved.

### 5. Continuous Improvement
AI-assisted workflows are evaluated for quality, safety, and effectiveness. Non-inferiority evaluation ensures AI assistance does not degrade outcomes.

## This MCP Server's Role

This server is the technical implementation of Pillar 2 (Validated Context). It exposes:
- Engineering standards as structured resources
- Controls as retrievable rules
- Review checklists as tools
- Prompt templates as reusable workflows
- Use-case classification logic

## Roadmap

1. **MVP (current):** Read-only local context server with STDIO transport
2. **Phase 2:** Vector search, semantic retrieval
3. **Phase 3:** HTTP transport, team profiles, remote hosting
4. **Phase 4:** Expert review workflow integration, policy versioning
5. **Phase 5:** GitHub PR metadata integration, accessibility audit integration

---
id: playbook.ai-assisted-feature-delivery
title: AI-Assisted Feature Delivery Playbook
description: Step-by-step workflow for delivering a feature with AI assistance while maintaining quality and human accountability.
type: playbook
status: source-informed
validation_status: source-informed
risk_level: medium
owner: engineering
tags:
  - feature-delivery
  - workflow
  - ai-assisted
related:
  - standard.responsible-ai-usage
  - control.human-in-the-loop
  - standard.ai-pr-review
updated: 2026-05-08
---

# AI-Assisted Feature Delivery Playbook

## Overview

Use AI assistance to accelerate feature delivery while keeping humans accountable for all decisions and code that reaches production.

## Steps

### 1. Classify the Use Case

Before using AI assistance, classify the task:
- Use `classify_ai_use_case` tool or the Responsible AI Usage Standard
- If prohibited: stop and escalate
- If restricted: obtain required approvals first
- If allowed: proceed with standard workflow

### 2. Build a Context Pack

Use `build_context_pack` with `taskType: "feature"` to retrieve:
- Relevant engineering rules
- Standards that apply
- Checklist for this task type

### 3. Generate an Implementation Plan

Use the `implementation_plan` prompt to generate a plan before writing code.
- Human must review and approve the plan
- Clarify ambiguities before implementation starts

### 4. Implement with TDD

- Write failing tests first
- Use AI to suggest implementation
- Human reviews all AI-generated code before committing
- Tests must pass before committing

### 5. AI PR Review

- Use `ai_pr_review` prompt to generate an AI review
- AI review supplements, does not replace, human review
- Human reviewer is reviewer of record

### 6. Human Review and Merge

- Human reviewer reads AI findings and applies independent judgment
- Human approves and merges (never AI)
- Document any overridden AI findings

## Human Checkpoints (Non-Negotiable)

1. ✅ Use case classified
2. ✅ Implementation plan approved
3. ✅ Code reviewed by human before commit
4. ✅ Tests pass
5. ✅ Human approves and merges PR

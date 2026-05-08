---
id: control.human-in-the-loop
title: Human-in-the-Loop Control
description: Requires human review and approval at defined checkpoints before AI-assisted work progresses.
type: control
status: source-informed
validation_status: source-informed
risk_level: high
owner: engineering
tags:
  - human-in-the-loop
  - governance
  - review
related:
  - standard.responsible-ai-usage
  - standard.agent-governance
updated: 2026-05-08
---

# Human-in-the-Loop Control

## Requirement

Human review and approval is required at the following checkpoints:

1. Before any AI-generated code is committed to a shared branch
2. Before any AI-generated PR is merged
3. Before any AI-generated security assessment is treated as authoritative
4. Before any AI-generated accessibility assessment is used for compliance claims
5. Before any AI agent is granted write access to production systems
6. Before any AI-generated architectural decision is implemented

## Rationale

AI systems can produce plausible but incorrect output. Hallucinated APIs, missed security vulnerabilities, and incomplete accessibility checks are known failure modes. Human oversight is the primary safeguard against these risks reaching production.

## Implementation

- Code review workflows must require at least one human approver
- AI review findings must be labeled as AI-generated in review comments
- CI/CD pipelines must not auto-merge based on AI review alone
- All AI agents must operate with the minimum permission level needed

## Enforcement

Teams that bypass human-in-the-loop checkpoints for restricted or high-risk tasks must document the exception and obtain manager approval before proceeding.

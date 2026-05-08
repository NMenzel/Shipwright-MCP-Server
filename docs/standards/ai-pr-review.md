---
id: standard.ai-pr-review
title: AI PR Review Standard
description: Governs how AI-assisted pull request reviews are conducted and what they may and may not do.
type: standard
status: source-informed
validation_status: source-informed
risk_level: medium
owner: engineering
tags:
  - pr-review
  - code-review
  - governance
related:
  - control.human-in-the-loop
  - standard.responsible-ai-usage
updated: 2026-05-08
---

# AI PR Review Standard

## Purpose

Define what AI may check in a pull request, how findings should be reported, and what humans must always do.

## What AI May Check

- Architecture fit with existing patterns
- SOLID, DRY, KISS principle violations
- TypeScript type safety and `any` usage
- Test coverage gaps
- Security patterns: secrets, injection, auth checks
- Accessibility: semantic HTML, ARIA on UI changes
- Performance: obvious N+1 queries, unnecessary re-renders
- Dependency additions without justification
- Hallucinated or misused APIs

## What AI Must Not Do

- Approve a pull request
- Mark a PR as reviewed on behalf of a human
- Override human reviewer judgment
- Certify security or compliance compliance
- Merge code

## Human Reviewer Responsibilities

The human reviewer is always the reviewer of record. They must:

1. Read all AI findings and exercise independent judgment
2. Verify any flagged issues in the actual codebase
3. Not assume AI findings are complete or correct
4. Be the one to approve or reject the PR

## Finding Severity Levels

| Severity | Meaning |
|---------|---------|
| Critical | Must fix before merge; likely to cause production failures or security incidents |
| High | Should fix before merge |
| Medium | Should address soon; does not block merge |
| Low | Suggestion; no action required |

---
id: standard.token-optimization
title: Token Optimization Standard
description: Rules for reducing irrelevant input and unnecessary output without lowering quality.
type: standard
status: source-informed
validation_status: source-informed
risk_level: medium
owner: engineering
tags:
  - token-optimization
  - context-engineering
  - prompt-design
related:
  - control.non-inferiority-evaluation
  - playbook.milestone-checkpoint-summary
updated: 2026-05-08
---

# Token Optimization Standard

## Purpose

Reduce token waste without sacrificing quality, reliability, or safety. Token optimization is never an excuse to omit safety checks on high-risk tasks.

## Rules

### Input Optimization

1. **Include only relevant context.** Do not paste entire files when only a function is relevant.
2. **Remove redundant re-explanation.** If the system prompt already states a rule, do not repeat it in the user message.
3. **Specify output format upfront.** Structured output contracts reduce back-and-forth.
4. **Use the right mode for the risk level.** Concise for low-risk; full context for high-risk.

### Output Optimization

5. **Specify exactly what you need.** "Return only the function" prevents verbose explanations.
6. **Request structured JSON for automation.** Typed, machine-readable output reduces post-processing.
7. **Avoid asking for summaries of what the AI just did.** The output speaks for itself.

### Risk-Level Rules

| Risk Level | Mode | Context |
|-----------|------|---------|
| Low | Concise | Minimal relevant code |
| Medium | Balanced | Relevant files and specs |
| High | Full Context | Complete relevant context; do not compress |
| Critical | Full Context | All relevant context plus explicit constraints |

## Anti-Patterns

- Compressing prompts for security or compliance tasks
- Omitting error conditions to save tokens
- Using terse prompts for architectural decisions
- Cutting off edge cases to reduce length

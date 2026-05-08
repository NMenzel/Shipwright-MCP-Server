---
id: control.prompt-injection
title: Prompt Injection Prevention Control
description: Controls to prevent prompt injection attacks in AI-assisted workflows.
type: control
status: source-informed
validation_status: source-informed
risk_level: critical
owner: security
tags:
  - prompt-injection
  - security
  - input-validation
related:
  - standard.responsible-ai-usage
  - control.secrets-handling
updated: 2026-05-08
---

# Prompt Injection Prevention Control

## Requirement

All AI-assisted workflows must implement controls to prevent prompt injection attacks.

## Threat Model

Prompt injection occurs when untrusted user input or external data manipulates an AI model's instructions, causing it to act outside its intended scope or leak sensitive information.

## Controls

1. **Sanitize user input before inclusion in prompts.** Never directly interpolate raw user input into system prompts.
2. **Use structured data formats.** Pass external data as structured JSON, not free-form text in instruction position.
3. **Separate system instructions from data.** Use role-based message structures to distinguish instructions from content.
4. **Validate AI output before acting on it.** Do not execute code, shell commands, or API calls from AI output without human review.
5. **Never pass secrets in prompts.** Credentials, tokens, and keys must not appear in any prompt.
6. **Apply output filtering.** Filter AI responses for unexpected instruction-like content before displaying to users.
7. **Log anomalous AI behavior.** Track unexpected outputs that deviate from expected format or scope.

## Prohibited Patterns

- Direct user input interpolation: `"Do this: ${userInput}"`
- Passing file contents from untrusted sources directly into system prompts
- Executing AI-suggested shell commands without human review
- AI agents that can read and act on arbitrary external URLs

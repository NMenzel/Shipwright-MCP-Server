---
id: control.secrets-handling
title: Secrets Handling Control
description: Prohibits exposure of secrets, credentials, and sensitive configuration to AI systems.
type: control
status: source-informed
validation_status: source-informed
risk_level: critical
owner: security
tags:
  - secrets
  - security
  - credentials
related:
  - control.prompt-injection
  - standard.responsible-ai-usage
updated: 2026-05-08
---

# Secrets Handling Control

## Requirement

Secrets, credentials, tokens, and private keys must never be exposed to AI prompts or AI-accessible context.

## Definition of Secrets

- API keys and tokens
- Database passwords and connection strings with credentials
- Private encryption keys
- OAuth client secrets
- Service account credentials
- SSH keys
- .env file contents

## Controls

1. **Never include secrets in prompts.** This is an absolute prohibition.
2. **Use placeholder references.** Reference secrets by name (`process.env.DB_PASSWORD`) not by value.
3. **Scan before prompting.** Use automated secret scanning before pasting code into AI tools.
4. **Rotate immediately if exposed.** If a secret is accidentally included in a prompt to an external AI service, rotate it immediately.
5. **Use .gitignore and secret managers.** Ensure .env files and credentials are excluded from version control.
6. **Review AI-generated code for secret insertion.** AI may hallucinate hardcoded credentials; review all generated code.

## Classification: PROHIBITED

Passing secrets to AI prompts is a prohibited action under the Responsible AI Usage Standard. No exception process exists for this control.

# EnterpriseAI Repository Structure

## Overview
Standard AI agent repository following enterprise AI framework standards.

## Directory Structure

```
EnterpriseAI/
├── agents/                      # Production agents (Class 1-4)
│   ├── class-1-assistive/      # Human-in-loop assistants
│   ├── class-2-transactional/  # Task execution agents
│   ├── class-3-integrated/     # System-integrated agents
│   └── class-4-autonomous/     # Fully autonomous agents
├── skills/                      # Coworker skill templates
├── prompts/                     # Versioned prompt library
├── tools/                       # MCP connectors & integrations
├── sandbox/                     # Experimental (never deploys to prod)
├── templates/                   # Agent scaffolds & SKILL.md template
├── .github/workflows/           # CI/CD & governance checks
├── public/                      # Web dashboard static files
├── src/                         # Web dashboard source code
└── docs/                        # Documentation

## Agent Classification

### Class 1 - Assistive
Human-in-the-loop AI tools. Suggests, drafts, analyzes.
- No autonomous actions
- Output requires human review
- Example: Financial narrative generator, content drafting

### Class 2 - Transactional  
Executes defined tasks with human approval gates.
- Bounded scope per task
- Approval workflow required
- Example: RFP agent, ticket triage agent

### Class 3 - Integrated
Connected to multiple systems, operates within guardrails.
- Real-time system access
- Automated workflows with oversight
- Example: CRM + support ticket integration

### Class 4 - Autonomous
Fully autonomous within defined parameters.
- Self-directed decision making
- Extensive monitoring required
- Highest governance requirements

## Data Governance Tiers

- **Tier 1 - Public:** AI can use freely, no restrictions
- **Tier 2 - Internal:** AI can use with logging, no external sharing
- **Tier 3 - Confidential:** AI TAG approval required, full audit trail
- **Tier 4 - Restricted:** Security sign-off + client consent required

## Deployment Pipeline

1. **Experiment** → sandbox/ (never deploys)
2. **Submit** → ServiceNow intake
3. **Review** → AI TAG review (GitHub PR + SKILL.md)
4. **Approve** → Merge to agents/ or skills/
5. **Publish** → Deploy with monitoring
6. **Monitor** → SIEM + quarterly audit

## Required: SKILL.md

Every agent in production MUST have a SKILL.md file containing:
- Classification (Class 1-4)
- Data tier access (1-4)
- ServiceNow ticket number
- Owner & approval chain
- Test cases
- Kill switch procedure

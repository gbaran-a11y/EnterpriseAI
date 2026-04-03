# EnterpriseAI

Enterprise AI Activation & Delivery Platform

## Overview

This repository contains the enterprise AI agent framework, including:
- Standard agent structure (Class 1-4 agents)
- Skills library and prompt templates
- Interactive web dashboard for AI program management
- Governance and compliance frameworks

## Quick Start

### Install Dependencies
```bash
npm install
```

### Run Development Server
```bash
npm run dev
```

The dashboard will be available at `http://localhost:5173`

### Build for Production
```bash
npm run build
```

### Deploy to GitHub Pages
```bash
npm run deploy
```

## Repository Structure

```
EnterpriseAI/
├── agents/                  # Production AI agents
│   ├── class-1-assistive/
│   ├── class-2-transactional/
│   ├── class-3-integrated/
│   └── class-4-autonomous/
├── skills/                  # Coworker skill templates
├── prompts/                 # Versioned prompt library
├── tools/                   # MCP connectors & integrations
├── sandbox/                 # Experimental (never deploys)
├── templates/               # SKILL.md templates
├── src/                     # Web dashboard source
└── public/                  # Static assets
```

## Agent Classification

- **Class 1 - Assistive:** Human-in-loop assistants
- **Class 2 - Transactional:** Task execution with approval
- **Class 3 - Integrated:** Multi-system integration
- **Class 4 - Autonomous:** Fully autonomous agents

## Data Governance

- **Tier 1:** Public data - AI can use freely
- **Tier 2:** Internal data - Logged access only
- **Tier 3:** Confidential - AI TAG approval required
- **Tier 4:** Restricted - Security + client consent

## Contributing

1. Create agents in `sandbox/` directory for experimentation
2. Submit ServiceNow ticket for review
3. Complete SKILL.md documentation
4. Submit PR for AI TAG review
5. Upon approval, agent moves to appropriate `agents/class-X/` directory

## Dashboard Features

The web dashboard provides:
- AI Ecosystem visualization
- Adoption metrics and analytics
- Use case pipeline tracking
- Intake process management
- AI Lab & Skills repository
- Data governance framework

## Tech Stack

- React 18
- Vite
- Recharts for data visualization
- Deployed via GitHub Pages

## License

Internal use only - Proprietary

## Live Site

**Repository:** https://github.com/gbaran-a11y/EnterpriseAI  
**GitHub Pages:** https://gbaran-a11y.github.io/EnterpriseAI/

## Contact

For questions about AI governance, agent deployment, or this repository, contact the AI TAG team.

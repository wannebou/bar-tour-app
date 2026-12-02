# ADR-001: Use a Monorepo

- **Status:** Accepted
- **Date:** 2026-12-02
- **Decision owners:** Bar Tour project

## Context

The application consists initially of a React/TypeScript frontend, a Python/FastAPI backend, database initialization assets, documentation, and CI workflows. These components are developed together by one project owner and are expected to evolve in coordinated milestones.

Separate repositories would require additional repository management and cross-repository coordination without providing a meaningful benefit at the current scale.

## Decision

Use a **monorepo** to host the frontend, backend, database-related assets, documentation, and CI configuration in one Git repository.

Proposed top-level structure:

```text
bar-tour-app/
├── backend/
├── frontend/
├── database/
├── docs/
│   ├── architecture/
│   └── decisions/
├── .github/
│   └── workflows/
├── .env.example
├── .gitignore
├── docker-compose.yml
└── README.md
```

Each application component retains its own dependency management and build/test commands. The repository root contains shared orchestration and project documentation.

## Consequences

### Positive

- One place to find application code, infrastructure definitions, and documentation.
- Atomic commits can update API and frontend contracts together.
- Simpler local development and onboarding.
- CI can validate all components in one workflow or in separate path-filtered jobs.
- Easier to maintain a coherent portfolio project.

### Negative

- The repository contains multiple ecosystems and toolchains.
- CI may need path filtering or separate jobs to avoid unnecessary work.
- Access control is repository-wide rather than independently configurable per component.
- Clear ownership and folder boundaries remain important as the codebase grows.

## Alternatives considered

### Separate frontend and backend repositories

Rejected for the initial project because the components are tightly coordinated and independently versioning them would add overhead.

### Monorepo with a workspace/build orchestrator

Deferred. A dedicated orchestrator is not justified for the current project size. Reconsider if shared packages, complex dependency graphs, or build performance become significant concerns.

## Review conditions

Reconsider this decision if frontend and backend acquire independent teams, release cycles, access-control requirements, or deployment lifecycles that materially benefit from separate repositories.
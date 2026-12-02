# Bar Tour App — Architecture Overview

## 1. Purpose

Bar Tour is a web application for planning and running collaborative bar tours. A tour consists of an ordered itinerary of bars and a group of participants. Users can create and join tours, view the itinerary on a map, and manage the tour while it is in progress.

A key operational requirement is that a bar may become unavailable during an active tour. When a participant marks a subsequent bar as closed, the application must exclude that bar from the remaining itinerary and calculate an updated route.

This document describes the initial target architecture. The implementation is intended to evolve incrementally, beginning with a small, testable core and adding capabilities as milestones are completed.

## 2. Architectural principles

- **Modular monolith first:** keep the initial system straightforward to develop and deploy, while separating responsibilities into clear modules.
- **API-first backend:** expose application capabilities through a versioned REST API.
- **Explicit domain rules:** keep tour lifecycle and itinerary rules in backend services rather than duplicating them in the frontend.
- **Relational source of truth:** persist business entities and relationships in PostgreSQL.
- **Spatial awareness:** use PostGIS for geographic data and spatial queries.
- **Replaceable integrations:** isolate mapping, routing, authentication, and notification providers behind service boundaries where practical.
- **Automated quality checks:** use tests, linting, formatting, type checking, and CI from the beginning.
- **Incremental delivery:** introduce complexity only when a milestone requires it.

## 3. High-level system context

```mermaid
flowchart LR
    U[Tour participants] --> FE[React web application]
    FE -->|HTTPS / JSON| API[FastAPI REST API]
    API --> DB[(PostgreSQL + PostGIS)]
    API --> ROUTE[Routing / optimization service]
    FE --> MAP[Map tiles and map rendering]
```

The frontend is responsible for presentation and user interaction. The backend validates requests, enforces business rules, coordinates persistence, and exposes data through the API. PostgreSQL/PostGIS stores application data. Mapping and route calculation are integrations, not sources of truth for tour state.

## 4. Technology architecture

| Layer | Initial technology | Responsibility |
|---|---|---|
| Frontend | React, TypeScript, Vite | Browser application and user interaction |
| Styling | Tailwind CSS | UI styling |
| HTTP client | Axios | API communication |
| Backend | Python, FastAPI, Pydantic | REST API, validation, application services |
| Persistence | SQLAlchemy | Database access and ORM mapping |
| Migrations | Alembic | Versioned database schema changes |
| Database | PostgreSQL + PostGIS | Relational and geographic persistence |
| Map UI | Leaflet + OpenStreetMap-compatible tiles | Display bars and itineraries |
| Route optimization | Google OR-Tools (planned) | Route optimization when required |
| Backend tests | Pytest | API, service, and persistence tests |
| Frontend tests | Vitest + Testing Library | Component and frontend behavior tests |
| Quality | Ruff, MyPy, ESLint, Prettier | Linting, typing, and formatting |
| Local environment | Docker Compose | Repeatable local infrastructure |
| CI | GitHub Actions | Automated validation on changes |

Technology choices are initial project decisions and may be revisited through an Architecture Decision Record (ADR) when requirements or constraints materially change.

## 5. Backend structure

The backend is organized by technical responsibility initially, with business-domain modules introduced as the domain model grows.

```text
backend/
├── app/
│   ├── api/          # HTTP routes and API dependencies
│   ├── core/         # Configuration, database, shared infrastructure
│   ├── models/       # SQLAlchemy models
│   ├── schemas/      # Pydantic request/response schemas
│   ├── services/     # Application and domain logic
│   └── main.py       # FastAPI application
├── alembic/          # Database migrations
├── tests/
├── pyproject.toml
└── Dockerfile
```

As the application grows, related modules can be grouped by domain (for example, tours, bars, and participants) without introducing a distributed-services architecture prematurely.

## 6. Frontend structure

```text
frontend/
├── src/
│   ├── assets/
│   ├── components/   # Shared UI components
│   ├── features/     # Domain-oriented UI functionality
│   ├── hooks/
│   ├── layouts/
│   ├── pages/
│   ├── services/     # API clients and integration code
│   ├── types/
│   ├── utils/
│   ├── App.tsx
│   └── main.tsx
├── public/
└── package.json
```

The `features` directory is intended to hold functionality grouped by business capability, such as tour management, bar selection, participants, and orders. Shared components should remain domain-neutral.

## 7. Core domain concepts

The initial domain is expected to include:

- **User:** a person using the application.
- **Bar:** a venue that can be included in a tour, with its location and relevant details.
- **Tour:** a planned or active group event.
- **Tour participant:** a user's participation in a tour, including their role or status.
- **Tour stop:** a bar's occurrence in a tour itinerary, including its order and operational status.

The precise attributes, constraints, and relationships will be documented in the data-model milestone before implementation.

## 8. Itinerary and route recalculation

The itinerary is application data: the backend stores the ordered stops and their statuses. A route provider or optimization component may calculate a suggested ordering or route, but it does not own the tour's state.

When a stop is marked closed during an active tour, the backend should:

1. Verify that the tour is active and the stop belongs to it.
2. Validate that the stop can transition to the closed/unavailable state.
3. Persist the status change.
4. Recalculate the remaining itinerary using eligible, not-yet-visited stops.
5. Persist the revised order or route result.
6. Return the updated itinerary to clients.

The exact optimization objective (for example, shortest walking distance or travel time) and routing data source must be specified in the route-planning milestone. The system should handle the case where no valid route can be calculated.

## 9. Deployment topology

The initial local development environment uses Docker Compose for infrastructure services. The frontend and backend can run directly on the developer workstation during early development, while PostgreSQL/PostGIS runs in a container. A later milestone can containerize the complete application and define a production deployment.

```mermaid
flowchart TB
    subgraph Local["Local development"]
        Browser[Browser]
        Vite[Vite development server]
        FastAPI[FastAPI application]
        Compose[Docker Compose]
        PG[(PostgreSQL + PostGIS)]
        Browser --> Vite
        Vite -->|API requests| FastAPI
        FastAPI --> PG
        Compose -. manages .-> PG
    end
```

Production hosting, domain management, TLS, secrets management, backups, observability, and deployment automation are intentionally deferred until the deployment milestone.

## 10. Quality attributes and non-functional concerns

- **Maintainability:** clear module boundaries, documented decisions, consistent formatting, and small changes.
- **Correctness:** domain rules enforced on the server and covered by automated tests.
- **Data integrity:** database constraints and transactions protect relationships and tour state.
- **Security:** validate input, protect secrets, apply authentication and authorization before exposing sensitive operations, and use HTTPS in production.
- **Reliability:** health checks, database connection checks, backups, and observable failures.
- **Performance:** measure before optimizing; add indexes and caching based on actual query patterns.
- **Accessibility and usability:** build responsive, keyboard-accessible UI and make active-tour state clear.

## 11. Evolution strategy

The architecture will evolve through milestones:

1. **Foundation:** repository, local environment, database connectivity, API skeleton, frontend skeleton, tests, and CI.
2. **Domain model:** core entities, relationships, constraints, and migrations.
3. **Core API:** CRUD and business operations for bars, tours, participants, and stops.
4. **Frontend workflows:** tour creation, joining, and itinerary views.
5. **Maps and routing:** geographic display and route calculation/recalculation.
6. **Authentication and authorization:** user identity, sessions/tokens, and permissions.
7. **Additional capabilities:** orders, shared expenses, real-time updates, and PWA support.
8. **Deployment:** production hosting, observability, security hardening, and operational procedures.

The project should remain deployable and testable at each milestone.
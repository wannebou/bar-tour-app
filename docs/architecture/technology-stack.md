# Bar Tour App — Technology Stack

## 1. Selection criteria

The stack is selected to support an enterprise-oriented portfolio project while remaining accessible for a solo developer. Priority is given to widely used technologies, clear separation of concerns, open-source tooling where practical, strong testing support, and skills transferable to professional software teams.

The stack is intentionally a modular monolith for the initial releases. Microservices, Kubernetes, and complex cloud infrastructure are not prerequisites for demonstrating sound engineering practices.

## 2. Application stack

| Concern | Technology | Why it is used |
|---|---|---|
| Language (backend) | Python 3.11+ | Productive ecosystem and strong data/geospatial libraries |
| API framework | FastAPI | Typed REST APIs, dependency injection, OpenAPI generation |
| API/data validation | Pydantic | Request, response, and configuration validation |
| ORM | SQLAlchemy 2.x | Explicit database mapping and transaction management |
| Migrations | Alembic | Version-controlled, reviewable schema evolution |
| Database | PostgreSQL | Mature relational database and transactional guarantees |
| Geospatial | PostGIS | Geographic types, indexes, and spatial operations |
| Driver | Psycopg 3 | PostgreSQL connectivity |
| Frontend | React + TypeScript | Component-based UI with static type checking |
| Build/dev server | Vite | Fast frontend development and production builds |
| Styling | Tailwind CSS | Utility-first styling |
| HTTP client | Axios | Centralized API communication |
| Map rendering | Leaflet | Interactive maps |
| Map data/tiles | OpenStreetMap ecosystem | Open geographic data; tile-provider terms must be respected |
| Route optimization | Google OR-Tools (planned) | Combinatorial optimization for itinerary planning |

## 3. Development and quality tooling

| Concern | Tool | Usage |
|---|---|---|
| Source control | Git | Local version history |
| Repository hosting | GitHub | Collaboration, issues, portfolio, CI |
| Containers | Docker | Reproducible service environments |
| Local orchestration | Docker Compose | Run database and application services |
| Backend tests | Pytest | Unit, integration, and API tests |
| Frontend tests | Vitest | Frontend test runner |
| Component testing | React Testing Library | Test user-visible component behavior |
| Python lint/format | Ruff | Fast linting and formatting |
| Python static typing | MyPy | Static type checking |
| Frontend lint | ESLint | TypeScript/React code checks |
| Frontend formatting | Prettier | Consistent formatting |
| CI | GitHub Actions | Automated quality gates |

## 4. Hosting and external services

Hosting choices are deliberately deferred. A portfolio-grade deployment should eventually cover:

- **Frontend hosting:** static hosting or a container-based web service.
- **Backend hosting:** a managed application/container platform.
- **Database hosting:** managed PostgreSQL with PostGIS support, or a separately managed PostgreSQL instance.
- **Domain and TLS:** custom domain and HTTPS.
- **Secrets:** environment variables or a platform secrets manager; never commit secrets.
- **Backups:** automated database backups and a tested restore procedure.
- **Observability:** structured logs, error reporting, uptime/health checks, and basic metrics.
- **Maps/routing:** a tile and routing provider selected after reviewing usage limits, attribution, licensing, and pricing.

Do not assume that the public OpenStreetMap tile servers are a free, unlimited production tile-hosting service. Select a provider whose usage policy matches the application.

## 5. Version and dependency policy

- Pin and review dependencies through lock files (`package-lock.json` and a Python lock strategy if/when adopted).
- Prefer supported stable releases and upgrade deliberately.
- Keep runtime dependencies separate from development dependencies.
- Use reproducible installation commands in the README and CI.
- Review dependency advisories and breaking changes before upgrades.
- Avoid adding libraries before a concrete requirement exists.

The Python project declares its supported minimum version in `pyproject.toml`. The frontend uses npm and its package lock file to reproduce the installed dependency tree.

## 6. Configuration and secrets

Configuration should be supplied through environment variables. Local `.env` files are for developer machines and must be excluded from Git. Commit `.env.example` with variable names and safe placeholder values only.

Typical configuration values include:

- `DATABASE_URL`
- application environment (development/test/production)
- allowed frontend origins
- authentication secrets (when authentication is introduced)
- external mapping/routing provider keys (if required)

Never expose server-side secrets through frontend variables. Vite variables prefixed with `VITE_` are bundled into browser code and must be treated as public.

## 7. Testing strategy

- **Unit tests:** domain services and deterministic business rules.
- **API tests:** request validation, response contracts, and HTTP behavior.
- **Database integration tests:** SQLAlchemy mappings, constraints, migrations, and transaction behavior against a test database.
- **Frontend component tests:** user interactions and visible state.
- **End-to-end tests:** introduce when critical user journeys exist.
- **Migration checks:** verify that a clean database can be upgraded to the current head revision.

Tests should not depend on production data or live third-party services. External integrations should be isolated and mocked or tested against controlled environments.

## 8. Security baseline

- Validate all incoming data.
- Enforce authorization in backend services/API dependencies, not only in the UI.
- Use parameterized ORM/database operations.
- Store secrets outside source control.
- Configure CORS narrowly for known frontend origins.
- Use HTTPS and secure cookie/token practices in production.
- Apply database least privilege and avoid using a superuser account for the application.
- Keep dependencies patched and review security advisories.

## 9. Deliberately deferred technologies

The following are not required for the initial core:

- Microservices and service mesh
- Kubernetes
- Kafka or other message brokers
- Redis and distributed caching
- Dedicated identity provider
- Complex infrastructure-as-code
- Paid mapping or routing subscriptions

They may be evaluated later if measurable requirements justify their operational cost.
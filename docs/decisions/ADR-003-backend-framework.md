# ADR-003: Use FastAPI for the Backend API

- **Status:** Accepted
- **Date:** 2026-12-02
- **Decision owners:** Bar Tour project

## Context

The application requires a backend API to expose tour and bar functionality to a separate React/TypeScript frontend. The backend must validate requests, enforce business rules, coordinate database transactions, and provide an API contract that frontend developers can inspect and test.

Python is the selected backend language. The project also intends to demonstrate professional engineering practices such as type hints, automated tests, API documentation, and database migrations.

## Decision

Use **FastAPI** as the backend web framework, with:

- **Pydantic** for request/response validation and application configuration.
- **SQLAlchemy 2.x** for database access and ORM mapping.
- **Alembic** for database schema migrations.
- **Psycopg 3** as the PostgreSQL driver.
- **Pytest** for automated backend tests.

Expose a versioned REST API, initially under `/api/v1`.

## Rationale

- FastAPI uses Python type annotations to define and validate API contracts.
- It provides OpenAPI and interactive API documentation automatically.
- Pydantic provides structured request and response validation.
- Dependency injection supports reusable concerns such as database sessions and authentication.
- The ecosystem integrates well with SQLAlchemy, PostgreSQL, and Pytest.
- It is suitable for a modular monolith and does not require microservices.

## Consequences

### Positive

- Clear API contracts and interactive documentation.
- Request validation is centralized and consistent.
- Strong support for dependency injection and test overrides.
- Python ecosystem can support later route optimization and data processing.
- The framework encourages typed interfaces between application layers.

### Negative

- Type annotations and Pydantic models require discipline to avoid duplicated or inconsistent schemas.
- SQLAlchemy transaction/session lifecycle must be managed explicitly.
- Async endpoints do not automatically make blocking database operations non-blocking; sync and async patterns must be chosen deliberately.
- The project must define its own domain and service boundaries rather than relying on the framework to impose them.

## Implementation guidelines

- Keep HTTP route handlers thin; delegate business operations to application/domain services.
- Separate SQLAlchemy persistence models from Pydantic API schemas.
- Use dependency injection for database sessions and other shared resources.
- Use explicit transaction boundaries for operations that update multiple related records.
- Version the API and maintain backward compatibility where practical.
- Add tests for both successful and invalid requests.
- Keep OpenAPI documentation accurate and avoid exposing internal database models directly.
- Do not introduce asynchronous database access unless there is a concrete need; consistency and maintainability take priority for the initial implementation.

## Alternatives considered

### Django + Django REST Framework

Not selected because the project benefits from a lightweight API-focused framework and explicit SQLAlchemy/Alembic learning. Django remains a credible alternative, particularly for applications needing a built-in admin, authentication, and a more integrated application framework.

### Flask

Not selected because FastAPI provides integrated validation, type-driven API definitions, dependency injection, and OpenAPI generation with less additional setup.

### Node.js backend (for example, NestJS)

Not selected because Python is the chosen backend language and is also useful for future optimization and data-processing capabilities. A TypeScript backend would introduce a second server-side language without a current requirement.

## Review conditions

Reconsider this decision if the application requires framework-level capabilities that materially outweigh FastAPI's benefits, or if team skills and operational constraints change.
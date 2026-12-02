# ADR-002: Use PostgreSQL with PostGIS

- **Status:** Accepted
- **Date:** 2026-12-02
- **Decision owners:** Bar Tour project

## Context

Bar Tour manages relational business entities such as users, tours, participants, and tour stops. Bars and itinerary stops also have geographic locations. The application must support spatial queries and, in later milestones, route planning and recalculation.

The database must provide transactional consistency for tour updates and a mature ecosystem suitable for a portfolio project.

## Decision

Use **PostgreSQL** as the primary relational database and enable **PostGIS** for geospatial capabilities.

Use SQLAlchemy 2.x for application persistence, Psycopg 3 as the PostgreSQL driver, and Alembic for version-controlled schema migrations.

Use Docker Compose to provide a repeatable local database environment.

## Rationale

- PostgreSQL provides relational integrity, transactions, indexes, and mature operational tooling.
- PostGIS adds spatial data types, spatial indexes, and geographic functions without requiring a separate spatial database.
- The combined platform can store business data and geographic information consistently.
- PostgreSQL and PostGIS are open source and widely used in data-intensive and geospatial applications.

## Consequences

### Positive

- One database is the source of truth for application and spatial data.
- Foreign keys and transactions can protect relationships and multi-step tour updates.
- Spatial indexes and functions support geographic filtering and proximity queries.
- SQLAlchemy and Alembic provide a structured persistence and migration workflow.

### Negative

- PostGIS adds extension and database-administration considerations.
- Developers must understand spatial reference systems, coordinate order, and geometry/geography semantics.
- Production hosting must explicitly support the required PostGIS version and extensions.
- Database migrations need care around extension-owned objects and schemas.

## Implementation guidelines

- Enable required PostGIS extensions through controlled database initialization or an explicit infrastructure setup step.
- Do not let application-generated Alembic migrations drop or modify extension-owned objects.
- Keep schema changes in reviewed Alembic revisions.
- Use database constraints for durable integrity rules where appropriate.
- Choose and document a spatial reference system before storing production coordinates. For longitude/latitude data, use the appropriate WGS 84 representation and ensure API coordinate ordering is consistent.
- Use a dedicated, least-privilege application database role; do not use the PostgreSQL superuser in the application.
- Use a separate test database for integration tests.

## Alternatives considered

### SQLite

Not selected as the primary database because PostgreSQL is a better fit for the intended relational, concurrent, and geospatial requirements. SQLite may still be useful for isolated unit tests, but tests involving PostGIS behavior should use PostgreSQL/PostGIS.

### MySQL

Not selected because PostgreSQL/PostGIS provides a strong integrated geospatial feature set and fits the project's intended technical learning goals.

### Separate geospatial service/database

Rejected for the initial architecture because it would introduce distributed data consistency and operational complexity before scale requires it.

## Review conditions

Reconsider this decision only if hosting constraints, scale, operational requirements, or new geospatial requirements demonstrate a clear advantage for another persistence architecture.
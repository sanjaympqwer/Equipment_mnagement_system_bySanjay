# Equipment Management System

Monorepo containing backend (Spring Boot), frontend (React), and database schema (PostgreSQL).

## Structure

- `/backend` – Spring Boot REST API
- `/frontend` – React + Vite + shadcn/ui + Tailwind
- `/db` – PostgreSQL schema and seed data

## Database setup

1. Install PostgreSQL and create a database:

```bash
createdb equipmentdb
```

2. Run the schema:

```bash
psql -U postgres -d equipmentdb -f db/schema.sql
```

3. Set the backend database password (recommended via env var):

```bash
set DB_PASSWORD=your_postgres_password
```

## Backend

- **Requirements:** Java 17+, Maven 3.x
- **Run:** `cd backend && mvn spring-boot:run`
- **Port:** 8081

## Frontend

- **Requirements:** Node.js 18+
- **Install:** `cd frontend && npm install`
- **Run:** `npm run dev`
- **Port:** 5173 (proxies `/api` to backend on 8081)

## Assumptions

- PostgreSQL runs locally; password is provided via `DB_PASSWORD` env var.
- Equipment types are managed via the `equipment_type` table; the schema includes a default type. No UI for managing types is provided; types can be added/updated directly in the database.
- Status values are exactly: `Active`, `Inactive`, `Under Maintenance`.

## Libraries

- **Backend:** Spring Boot 3.2, Spring Data JPA, PostgreSQL driver, Spring Validation.
- **Frontend:** React 18, Vite, Tailwind CSS, Radix UI (Dialog, Label, Select), class-variance-authority, clsx, tailwind-merge.

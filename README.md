# MRDCON (Medical Record Design Control)

A web app for designing and managing standardized medical record documents for clinical quality and compliance.

**Project context:** Academic project. No longer in active development.

## Tech Stack

TypeScript, Next.js, Python, FastAPI, and PostgreSQL.

## Getting Started

Copy [.env.example](.env.example) to `.env` and configure PostgreSQL. From the repository root, install the workspace dependencies and start the database:

```bash
pnpm install
docker compose up -d
```

Use the [client guide](client/README.md) to start the web app and the [server guide](server/README.md) to set up Python 3.11, install dependencies, and apply database migrations.

## Project Structure

- [client/](client/) — Web app.
- [server/](server/) — API and migrations.
- [docker-compose.yml](docker-compose.yml) — Local PostgreSQL service.

## Original Development Workflow

Development branched from `dev` and used `feature/<module>/<task-name>`, `fix/<module>/<description>`, `hotfix/<module>/<critical-issue>`, `refactor/<module>/<description>`, or `ci/<system>/<task>`. See [commitlint.config.js](commitlint.config.js) for the commit message rules.

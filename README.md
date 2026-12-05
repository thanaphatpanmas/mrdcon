# MRDCON · Medical Record Design Control

A web app for designing and managing standardized medical record documents for clinical quality and compliance.

> **Status** · Academic project · Discontinued

## Tech Stack

TypeScript, Next.js, Python 3.11, FastAPI, PostgreSQL, and Alembic.

## Getting Started

Use Node.js 20, pnpm, Docker Compose, and Python 3.11 with Poetry. Copy the [root environment example](.env.example) to `.env`, configure PostgreSQL, then run from the repository root:

```bash
pnpm install
docker compose up -d
```

Copy [server/.env.example](server/.env.example) to `server/.env` and set the matching database settings. From the repository root, install the API dependencies, apply the tracked migrations, and start the API:

```bash
cd server
poetry install
poetry run alembic upgrade head
poetry run fastapi dev
```

Copy the [client environment example](client/.env.example) to `client/.env.local` and point the client at the API. In a separate terminal from the repository root, run:

```bash
cd client
pnpm start
```

Open `http://localhost:3000`. For more setup detail, see the [client guide](client/README.md) and [server guide](server/README.md).

## Project Structure

- [client/](client/) — Medical record design interface.
- [server/](server/) — API and migrations.
- [docker-compose.yml](docker-compose.yml) — Local PostgreSQL service.

## Development History

Work branched from `dev`. The original branch prefixes were `feature/`, `fix/`, `hotfix/`, `refactor/`, and `ci/`. [Commit message rules](commitlint.config.js).

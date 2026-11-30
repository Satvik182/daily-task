
# Day 7 – Docker Compose & Dependencies

## Project: Public Transport Companion

A backend application for commuters to search transport routes and view service disruption notices.

## Tech Stack
- Node.js
- Express.js
- PostgreSQL
- Docker
- Docker Compose

## Features
- Search transport routes.
- Add new transport routes.
- View service disruption notices.
- Add disruption notices.
- PostgreSQL database connectivity health check.
- Docker Compose multi-container setup.
- Persistent database storage using a named volume.

## Architecture

The application has two services:

1. App: Express.js API running on port 3000.
2. Database: PostgreSQL running on port 5432.

The app waits for the database health check to pass before starting.

## Setup

1. Install Docker Desktop.
2. Clone the repository.
3. Create a `.env` file using `.env.example` as a reference.
4. Start the services:

```bash
docker compose up --build -d
```

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /health | Check app and database |
| GET | /api/routes | List transport routes |
| POST | /api/routes | Add a route |
| GET | /api/disruptions | List disruptions |
| POST | /api/disruptions | Add a disruption |

## Docker Compose Concepts

- Environment variables configure database credentials.
- Named volume `transport_data` preserves database records.
- PostgreSQL health check uses `pg_isready`.
- `depends_on` with `condition: service_healthy` waits for database readiness.

## Edge Case Testing

Stopped the database container and verified that `/health` returned HTTP 503.

Restarted the database and verified that the API recovered.

Removed and recreated containers using `docker compose down` and `docker compose up -d`. Previously stored disruption notices remained available because the named volume was preserved.

## Security Notes

- Database credentials are stored in `.env`.
- `.env` is excluded through `.gitignore`.
- SQL queries use parameters to reduce SQL injection risk.

## Limitations

- This is a backend demonstration, not a complete transport application.
- Sample route and disruption data is used.
- Authentication and real-time transport feeds are not implemented.

## Useful Commands

```bash
docker compose up --build -d
docker compose ps
docker compose logs
docker compose down
docker compose start db
```

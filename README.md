# Service Pulse Monitor

## Level

Cloud monitoring dashboard

## Problem It Solves

Small teams need a simple way to know whether important APIs are up, slow, or failing before users complain.

## Target Roles

DevOps Engineer, Cloud Engineer, Full Stack Developer

## Tech Stack

React/Next.js, Node.js, PostgreSQL, cron jobs, charts, Docker

## Key Features

- Register monitored services
- Scheduled uptime checks
- Response time history
- Incident creation
- Status page dashboard
- Dockerised local stack

## System Architecture

```mermaid
flowchart LR
  User[User / Recruiter Demo] --> UI[Web UI or API Client]
  UI --> API[Application API]
  API --> DB[(Database or Cloud Data Store)]
  API --> Logs[Logs and Monitoring]
  CI[GitHub Actions] --> Tests[Automated Tests]
  CI --> Deploy[Cloud Deployment]
  Deploy --> API
```

## Folder Structure

```text
.
|-- README.md
|-- LICENSE
|-- CONTRIBUTING.md
|-- .env.example
|-- .gitignore
|-- .github/
|   |-- workflows/
|   |-- PULL_REQUEST_TEMPLATE.md
|   |-- ISSUES.md
|   |-- MILESTONES.md
|   |-- LABELS.md
|-- docs/
|   |-- API.md
|   |-- ARCHITECTURE.md
|   |-- DEPLOYMENT.md
|   |-- SECURITY.md
|-- screenshots/
|-- src/
|-- test/
```

## Database Schema

```text
services(id, name, url, expected_status, check_interval_seconds, created_at)
checks(id, service_id, status_code, response_ms, success, checked_at)
incidents(id, service_id, title, status, started_at, resolved_at)
```

## API Endpoints

- `GET /api/services`
- `POST /api/services`
- `GET /api/services/:id/checks`
- `POST /api/checks/run`
- `GET /api/incidents`
- `PATCH /api/incidents/:id`

## Cloud Deployment Plan

Deploy API and dashboard to Render/Railway/Fly.io. Use managed PostgreSQL. Run scheduled checks through platform cron or GitHub Actions schedule.

## CI/CD Pipeline

GitHub Actions runs tests and builds Docker image on pull requests.

## Testing Strategy

Test check runner logic, incident state transitions, and API route validation. Add smoke tests for dashboard load.

## Security Considerations

Validate monitored URLs, prevent internal network scanning in production, rate-limit check creation, and protect admin endpoints.

## Local Setup

```bash
cp .env.example .env
npm install
npm test
npm run dev
```

## Screenshots

![Live service screenshot](screenshots/live-service.png)

The screenshot above was captured from the running local starter service after successful health and version checks.

## Demo Credentials

Use only local/demo credentials. Do not commit real accounts.

```text
Email: demo@example.com
Password: DemoPassword123!
```

## Resume Bullet Points

- Built a monitoring dashboard for API uptime, response time history, incidents, and service status using scheduled checks and PostgreSQL.
- Designed operational workflows for service health, incident tracking, Docker, and CI-ready deployment.

## LinkedIn Post Caption

I built Service Pulse Monitor to practise DevOps and cloud reliability concepts: uptime checks, response times, incidents, dashboards, Docker, and deployment planning.

## Portfolio Description

A service monitoring dashboard that tracks uptime, response time, and incidents, built to demonstrate reliability engineering and DevOps thinking.

## Commit Plan

1. `chore: scaffold repository structure`
2. `docs: add architecture and deployment plan`
3. `feat: add core data models`
4. `feat: implement primary workflow`
5. `test: add validation and service tests`
6. `ci: add GitHub Actions workflow`
7. `docs: add screenshots and demo instructions`

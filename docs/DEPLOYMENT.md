# Deployment

## Local

```bash
cp .env.example .env
npm install
npm test
npm run dev
```

## Docker

```bash
docker build -t service-pulse-monitor .
docker run --env-file .env -p 3000:3000 service-pulse-monitor
```

## Cloud

Deploy API and dashboard to Render/Railway/Fly.io. Use managed PostgreSQL. Run scheduled checks through platform cron or GitHub Actions schedule.

## Environment Variables

See `.env.example`.

## Smoke Test

After deployment:

1. Open the health endpoint or homepage.
2. Confirm database-backed routes work.
3. Check logs for errors.
4. Capture screenshot for README.

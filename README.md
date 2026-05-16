# Personal Website

Carlo Zhao's personal website built as a Vite React SPA plus a NestJS API service, backed by PostgreSQL through Prisma.

## V2.0 Upgrade

Personal Website V2.0 is implemented as a front-end/back-end separated architecture:

- `client/`: Vite + React 19 + Tailwind CSS v4 SPA for public pages and admin CMS.
- `server/`: NestJS + Prisma API service with PostgreSQL schema and Redis-backed rate limiting.
- `docker-compose.dev.yml`: local PostgreSQL 16 + Redis 7 infrastructure.
- `docker-compose.prod.yml` + `nginx/nginx.conf`: independent server production deployment.

V2.0 commands:

```bash
npm install
npm run build:server
npm run build:client
npm run build
```

Delivery docs:

- `docs/自检报告-v2.0.md`
- `docs/部署手册-v2.0.md`

## Backend Features

- Public API and admin CMS endpoints under `/api`.
- Prisma models for profile, projects, posts, comments, messages, subscribers, analytics, and site config.
- Redis-backed rate limiting for login and public write endpoints, with in-memory fallback.
- Static RSS feed, JSON Feed, sitemap, robots, and `llms.txt` files served by the Vite app.
- Nginx serves the SPA and reverse proxies API requests to the NestJS service.

See `docs/部署手册-v2.0.md` for deployment and backup instructions.

## Getting Started

Run the development server:

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) with your browser to see the result.

## Quality Checks

```bash
npm run lint
npm run build
```

## Environment Variables

Production variables:

- `DB_USER`
- `DB_PASSWORD`
- `REDIS_PASSWORD`
- `JWT_SECRET`
- `JWT_REFRESH_SECRET`
- `FRONTEND_URL`
- `RESEND_API_KEY`
- `CONTACT_TO_EMAIL`
- `CONTACT_FROM_EMAIL`

## Production Backup

```bash
npm run backup:prod
```

The backup script creates PostgreSQL dumps and uploads archives under `backups/`, then removes files older than 14 days by default.

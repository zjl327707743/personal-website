# Personal Website

Carlo Zhao's personal website built with Next.js App Router, React, Tailwind CSS, Three.js, and a backend-for-frontend layer.

## Backend Features

- Server-side content repository for profile, projects, experience, skills, and writing.
- Public API endpoints under `/api/profile`, `/api/projects`, `/api/posts`, and `/api/contact`.
- Validated contact form with local console fallback and optional Resend email delivery.
- RSS feed, JSON Feed, sitemap, robots, `llms.txt`, and health check routes.
- Server-rendered pages that pass typed data into focused client components.

See [docs/backend-architecture.md](docs/backend-architecture.md) for the architecture and production environment variables.

## Getting Started

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Quality Checks

```bash
npm run lint
npm run build
```

## Environment Variables

Optional production variables:

- `NEXT_PUBLIC_SITE_URL`
- `RESEND_API_KEY`
- `CONTACT_TO_EMAIL`
- `CONTACT_FROM_EMAIL`

Without `RESEND_API_KEY`, contact submissions are validated and logged by the server.

## Deploy on Vercel

Deploy with the Vercel Git integration or CLI:

```bash
vercel --prod
```

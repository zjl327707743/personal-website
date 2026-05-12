# Backend Architecture

This portfolio now uses Next.js as a backend-for-frontend layer instead of letting pages import hardcoded UI data directly.

## Goals

- Keep profile, projects, and writing behind server-side repository functions.
- Expose stable JSON endpoints for future integrations and external consumers.
- Accept contact form submissions through a validated backend endpoint.
- Publish machine-readable feeds for RSS readers, search engines, and AI tools.
- Leave clear replacement seams for Vercel Postgres, Vercel KV, GitHub, Notion, or a headless CMS.

## Data Flow

```mermaid
flowchart LR
  Content["src/lib/content.ts"] --> Pages["App Router pages"]
  Content --> Api["Route handlers"]
  Pages --> Client["Interactive client components"]
  Contact["Contact form"] --> ContactApi["/api/contact"]
  ContactApi --> Resend["Resend email provider when configured"]
  ContactApi --> Console["Console fallback in local/dev"]
```

## Server Modules

- `src/lib/content.ts`: server-only repository for profile, projects, blog posts, featured projects, and contact delivery.
- `src/lib/types.ts`: shared TypeScript contracts consumed by pages, client components, and route handlers.
- `src/lib/validation.ts`: contact payload validation at the HTTP boundary.
- `src/lib/site.ts`: deployment-safe site configuration from environment variables.

## Public Endpoints

- `GET /api/profile`: profile, skills, experience, socials, and projects.
- `GET /api/projects`: project collection.
- `GET /api/posts`: blog post collection.
- `GET /api/posts/[slug]`: single blog post.
- `POST /api/contact`: validated contact submission with lightweight rate limiting.
- `GET /api/health`: deployment health check.
- `GET /rss.xml`: RSS feed.
- `GET /feed.json`: JSON Feed.
- `GET /llms.txt`: compact project and writing summary for AI tools.
- `GET /sitemap.xml` and `GET /robots.txt`: search crawler metadata.

## Contact Delivery

`/api/contact` works locally without secrets by logging validated submissions to the server console. In production, set these Vercel environment variables to send email through Resend:

- `RESEND_API_KEY`
- `CONTACT_TO_EMAIL`
- `CONTACT_FROM_EMAIL`
- `NEXT_PUBLIC_SITE_URL`

## Recommended Next Steps

- Move `src/lib/content.ts` data into Vercel Postgres when content needs a private admin UI.
- Add Vercel KV for durable contact rate limiting across serverless instances.
- Add an authenticated admin route only after choosing an identity provider.
- Add analytics events in a route handler so client-side code does not own vendor credentials.

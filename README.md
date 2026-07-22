# QuadKitchen — Waitlist

Single-page waitlist site for QuadKitchen, built for the Software Product Management course at ISB. Visual design is frozen from the Claude Design bundle in the parent folder; this app implements the working signup flow.

## Stack

- Next.js (App Router) + Tailwind CSS
- Postgres for waitlist storage (`DATABASE_URL`)
- posthog-js for analytics

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Copy `.env.local.example` to `.env.local` and fill in:

- `DATABASE_URL` — a Postgres connection string. If unset, signups are logged to the console instead of persisted, so the page still works end to end locally.
- `NEXT_PUBLIC_POSTHOG_KEY` / `NEXT_PUBLIC_POSTHOG_HOST` — from your PostHog project settings. If unset, analytics calls are skipped.

## Data

One table, created automatically on first signup: `waitlist_signups (id, email unique, created_at)`.

## Analytics events

- `waitlist_page_viewed` — on page load
- `waitlist_cta_clicked` — hero CTA click
- `waitlist_signup_completed` — after a successful (or duplicate) signup

## Deploy

Push to GitHub, import into Vercel, attach a Postgres database (Vercel Postgres or Neon) so `DATABASE_URL` is injected automatically, and set the two `NEXT_PUBLIC_POSTHOG_*` env vars in the Vercel project settings.

# AI Receipt Manager

Production-focused receipt app with secure authentication, per-user authorization, AI extraction (image + PDF fallback), and analytics.

## Stack

- Next.js App Router + TypeScript
- Tailwind + reusable shadcn-style components
- MongoDB + Mongoose
- Simple signed-cookie auth (email/password)
- OpenAI Responses API (Vision + PDF parsing fallback)
- Chart.js analytics

## Setup

```bash
npm install
cp .env.example .env.local
```

Set env values in `.env.local`:

```env
MONGODB_URI=...
OPENAI_API_KEY=...
AUTH_SECRET=...
```

Run:

```bash
npm run dev
```

## Security and Auth

- Registration route: `POST /api/auth/register`
- Login route: `POST /api/auth/login`
- Logout route: `POST /api/auth/logout`
- Protected routes via `proxy.ts` for `/dashboard` and key APIs
- Per-user authorization in server actions and API routes (`requireAuthSession`)
- Input validation with `zod` and string sanitization (`sanitize-html`)
- Rate limits (in-memory) on:
  - `POST /api/upload`
  - `POST /api/extract`

## PDF Pipeline (Robust)

`/api/extract` behavior:

1. Image receipts: sends image to OpenAI Vision.
2. PDF receipts:
   - Primary: sends PDF directly to OpenAI (OCR + structured parse).
   - Fallback: extracts text with `pdf-parse`, then asks OpenAI to structure it.
3. Output always validated and normalized.
4. Includes confidence metadata:
   - `extractionConfidence` (0 to 1)
   - `needsReview` boolean

## Product UX Features

- Search, category/date filters, needs-review filter
- Pagination
- CSV export (`/api/receipts/export`)
- Bulk delete (`/api/receipts/bulk`)
- Confidence and review badges per receipt
- Improved loading, empty, and error states
- Accessible labels and keyboard-friendly controls

## Database and Operations

### Indexes

Receipt indexes are defined in schema and migration script for production query performance.

Run index migration:

```bash
npm run migrate:indexes
```

### Migration strategy

- Keep additive schema changes first (new fields optional/defaulted).
- Add indexes through migration scripts, then deploy app code.
- Backfill data in separate migration jobs when needed.

### Backup plan

- Use managed MongoDB automated backups (daily snapshots + point-in-time recovery).
- Keep retention at least 7–30 days for production.
- Test restore quarterly in staging.
- Store backup runbook with restore owner/on-call contact.

## Main Routes

- `/register` and `/login` for auth
- `/dashboard` for upload, extraction, management, and analytics

## Notes

- Rate limiting is in-memory for this starter; move to Redis/Upstash in multi-instance production.
- CSV export currently respects search/category filters.
- Replace local upload with cloud object storage (S3/UploadThing) for scale.
- If auth appears stale in local dev, clear the `app_session` cookie and sign in again.

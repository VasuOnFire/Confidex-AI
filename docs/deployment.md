# Deployment Guide

## Frontend (Vercel)

- Import `frontend/` as project root.
- Build command: `npm run build`.
- Output: Next.js default.
- Required env:
  - `NEXT_PUBLIC_API_URL`
  - `NEXT_PUBLIC_SOCKET_URL`

## Backend (Render / AWS)

- Root: `backend/`
- Start command: `npm run start`
- Build command: `npm run build`
- Required env:
  - `PORT`
  - `NODE_ENV`
  - `MONGO_URI`
  - `REDIS_URL`
  - `JWT_ACCESS_SECRET`
  - `JWT_REFRESH_SECRET`
  - `ENCRYPTION_KEY`
  - `STRIPE_SECRET_KEY`
  - `STRIPE_WEBHOOK_SECRET`
  - `RAZORPAY_KEY_ID`
  - `RAZORPAY_KEY_SECRET`
  - `RAZORPAY_WEBHOOK_SECRET`

## Database (MongoDB Atlas)

- Enable TLS and IP allow-list.
- Create separate DB users for staging and production.
- Enable backups and alerts.

## HTTPS + Domains

- Use managed TLS certificates.
- Restrict CORS to production frontend origins.

## Observability

- Wire logs to DataDog or CloudWatch.
- Add APM tracing (OpenTelemetry optional extension).
- Monitor payments and webhook errors.

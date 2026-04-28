# Confidex AI

Confidex AI is a production-grade confidential multi-agent startup evaluation SaaS with a premium 3D-inspired UI, real-time analysis updates, credits/subscriptions, and admin controls.

## Implemented End-to-End Flow

1. Launch intro screen with animated 3D brand reveal and auth-aware redirect.
2. Onboarding flow with floating 3D-style cards and CTA.
3. Authentication with email/password, OTP login, Google-ready endpoint, refresh token flow, and TOTP 2FA enable/disable.
4. Dashboard with glassmorphism cards, plan/credit visibility, and live agent progress.
5. Idea submission with confidential mode + auto-delete retention.
6. Multi-agent orchestration pipeline (Market, Finance, Execution, Marketing, Risk, Innovation).
7. Report experience with animated neural loading state, circular score meter, and section tabs.
8. Advanced tools: simulation, pitch deck generation, business plan generation, mentor chat.
9. Pricing and subscriptions with Stripe checkout and Razorpay order creation/verification.
10. Profile/security settings with password update, language preference, and account deletion.
11. Admin dashboard for users, revenue, AI usage, refunds, and fraud alert metrics.

## Monorepo

- `frontend/` Next.js 15 + TypeScript + Framer Motion + Zustand
- `backend/` Express + TypeScript + MongoDB + Redis + Socket.IO
- `docs/` architecture and deployment guidance
- `docker-compose.yml` local MongoDB + Redis

## Security and Reliability

- AES-256-GCM encryption for persisted idea payloads.
- bcrypt password hashing and hashed OTP storage.
- JWT access/refresh token flow.
- 2FA with TOTP (`otplib`).
- RBAC for admin routes.
- Input validation via Zod schemas.
- Centralized async error handling + typed HTTP errors.
- Stripe webhook signature validation + Razorpay signature verification.
- Auto-delete worker removes expired confidential ideas and linked reports.

## Quick Start

1. Infrastructure:
```bash
docker compose up -d
```

2. Install all workspaces:
```bash
npm install
```

3. Configure env:
```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env.local
```

4. Run full stack:
```bash
npm run dev
```

Frontend: `http://localhost:3000`  
Backend: `http://localhost:8080`

## Build Validation

```bash
npm run build -w backend
npm run build -w frontend
```

## Deployment Targets

- Frontend: Vercel
- Backend: AWS (ECS/Fargate) or Render
- Database: MongoDB Atlas
- Realtime: Socket.IO on backend service

## Disclaimer

AI-generated insights are advisory, not guaranteed.

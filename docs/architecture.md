# Confidex AI Architecture

## High-Level Services

- **Web App (Next.js)**
  - Onboarding, auth screens, idea workflows, report visualization, pricing, settings, admin.
- **API Service (Express)**
  - Auth, users, ideas, reports, orchestration, payments, subscriptions, admin analytics.
- **AI Orchestration Layer**
  - Multi-agent execution and aggregation with event streaming.
- **Data Stores**
  - MongoDB for core persistence.
  - Redis for cache, pub/sub, and job coordination.
- **Realtime Channel**
  - Socket.IO for live analysis progress and notifications.

## Multi-Agent Pipeline

1. Idea content received from client.
2. Idea fields encrypted (AES-256-GCM).
3. Orchestrator spawns domain agents:
   - Market
   - Finance
   - Execution
   - Marketing
   - Risk
   - Innovation
4. Intermediate progress published to websocket channel.
5. Aggregator computes weighted scores and final recommendation.
6. Report persisted and attached to idea.

## Security

- JWT access + refresh token pattern.
- bcrypt password hashing.
- TOTP 2FA support.
- Role-based admin access controls.
- Helmet security headers and CORS restrictions.
- Webhook signature verification for Stripe/Razorpay.

## Scale Readiness

- Horizontal API scaling behind load balancer.
- Stateless auth and shared Redis for distributed coordination.
- MongoDB Atlas replica sets.
- Queue extraction ready for BullMQ/SQS.

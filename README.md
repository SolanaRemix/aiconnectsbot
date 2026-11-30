# GODS CONNECT AI

**International social discovery for adults (18+)** — dating, friendship, and language exchange.

One TanStack Start / Nitro application serves:
- Public website
- Signed-in member app (`/app`, including Telegram Mini App shell)
- Telegram bot webhook (`@AiConnectsBot`)

**Status**: Working product structure. **Not production-ready.**  
Legal copy is draft. Telegram Stars, email verification, age assurance, and object storage require operator configuration. Practice discovery cards are labeled examples.

Live demo (preview): [https://aiconnect.grok.me](https://aiconnect.grok.me)

---

## Table of Contents

- [Features](#features)
- [Architecture Overview](#architecture-overview)
- [Prerequisites](#prerequisites)
- [Step-by-Step Setup & Configuration](#step-by-step-setup--configuration)
- [Telegram Bot Setup & Commands](#telegram-bot-setup--commands)
- [Environment Variables](#environment-variables)
- [Database & Migrations](#database--migrations)
- [Payments (Telegram Stars)](#payments-telegram-stars)
- [AI Features (xAI)](#ai-features-xai)
- [Admin & Operator Workflow](#admin--operator-workflow)
- [Security](#security)
- [Deployment (Vercel)](#deployment-vercel)
- [Production Acceptance & Launch Blockers](#production-acceptance--launch-blockers)
- [Development](#development)
- [Support & Legal](#support--legal)

---

## Features

- Public site: home, how it works, safety, membership, FAQ, legal drafts
- Sign-in: Google, X (Twitter), or email + password (Better Auth)
- Profiles, discovery (mutual yes only), matching, messaging
- Block, report, pause discovery, hide profile, account deletion
- Premium / VIP / 24h boost / extra-likes pack (prices in DB)
- Referrals, support tickets, full admin desk
- Telegram Mini App + bot commands + Stars checkout (when configured)
- Optional xAI drafts (improve intro, conversation starters, etc.)

---

## Architecture Overview

- **One app**, one PostgreSQL database, one entitlement + moderation model
- Surfaces:
  - Public routes (`/`, `/how-it-works`, `/safety`, `/membership`, legal pages)
  - Member app under `/app` (bottom nav: Home, Discover, Matches, Messages, Profile)
  - Admin at `/admin`
  - Bot: `POST /api/v1/telegram/webhook`
  - Health: `GET /api/v1/health` + `GET /api/v1/ready`
- Identity: Better Auth sessions (HTTP-only cookies). Telegram links via verified `initData` or one-time `/link` codes — does **not** mint a website session from Mini App alone.
- Matching is deterministic (age, preferences, blocks, mutual like). No fake compatibility %.
- Payments: Telegram Stars only. Entitlements written exclusively from verified `successful_payment`.

See `docs/ARCHITECTURE.md` for full details.

---

## Prerequisites

- Node.js 20+
- PostgreSQL (production) or the embedded PGLite (preview)
- Vercel account (recommended host) or equivalent
- Existing Telegram bot: **@AiConnectsBot** (do **not** create a new one)
- Host secret store capable of injecting environment variables (never commit secrets)

---

## Step-by-Step Setup & Configuration

### 1. Clone and install

```bash
git clone https://github.com/SolanaRemix/aiconnectsbot.git
cd aiconnectsbot
npm install
# Aaliyah’s Grace — Next.js Backend Platform

Option B backend-ready platform.

## Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Your uploaded `.env.local` is private and is not included in this ZIP. Copy your real keys into `.env.local` after unzipping.

## Includes
- Next.js App Router
- Product categories: Skincare, Haircare, Body Care, Kids
- Kids products: body wash, shampoo, skin cream, towels, toothbrushes
- Member account / guest checkout UI
- Email verification API demo
- 10% first-order reward demo
- Member dashboard structure
- AI assistant API route using OpenAI
- Stripe checkout API route
- Delivery, About, Contact pages

## Production next steps
Connect auth/database with Supabase, Clerk, NextAuth, or custom Postgres. Replace demo OTP with database-stored hashed codes. Add Stripe live keys when ready.

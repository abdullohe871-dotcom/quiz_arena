# QuizArena — Phase 1 Foundation

Modern multilingual educational quiz platform built with **Next.js (App Router, TypeScript)**, **Tailwind CSS**, **Supabase (PostgreSQL, Auth, Storage, RLS)**, and a **payment-provider-independent subscription architecture**.

## Included in Phase 1
- Clean SaaS design system with primary indigo/violet accent and responsive layouts
- Complete **Uzbek Latin (`uz` default) | Russian (`ru`) | English (`en`)** i18n with cookie persistence and separate JSON translation files
- Real **Supabase Auth**: email/password sign-up with verification, sign-in, forgot password, and Google OAuth
- Automatic `profiles` row + default free **`standard`** subscription created via PostgreSQL trigger (`handle_new_user`)
- Post-registration **Teacher / Student** role onboarding
- Protected routes with Next.js middleware session refresh
- Teacher & Student dashboard shells backed by live Supabase `profiles`, `subscriptions`, and seeded `subjects`
- Account settings with profile editing and avatar upload to Supabase Storage
- Subscription comparison page (`Standard` vs `Pro`) with billing history and verified webhook architecture stub (no fake activations)
- Full Phase 1 SQL migration (`supabase/migrations/0001_phase1_foundation.sql`) with Row Level Security and 4 educational subjects + topic categories

## Quick Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy environment variables and add your Supabase project keys:
   ```bash
   cp .env.example .env.local
   ```
3. Run `supabase/migrations/0001_phase1_foundation.sql` in your Supabase SQL Editor.
4. In Supabase Dashboard → Authentication → Providers:
   - Enable **Email** (with confirmation enabled).
   - Enable **Google** OAuth and set your redirect URL to `http://localhost:3000/auth/callback` (plus your Vercel production URL).
5. Run the development server:
   ```bash
   npm run dev
   ```

# AssignEarn Ultra Pro

Pakistan's #1 Assignment Earning Platform. Users complete assignments to earn money, with features for referrals, deposits, withdrawals, and a leaderboard.

## Stack

- **Frontend**: React 18 + TypeScript + Vite
- **UI**: shadcn-ui + Tailwind CSS + Radix UI + Framer Motion
- **Backend**: Supabase (auth + database)
- **Routing**: React Router v6
- **State**: TanStack Query

## Running the app

```bash
npm run dev
```

Starts the Vite dev server on port 5000. The workflow "Start application" handles this automatically.

## Environment variables

Stored in `.env`:
- `VITE_SUPABASE_URL` — Supabase project URL
- `VITE_SUPABASE_PUBLISHABLE_KEY` — Supabase anon key
- `VITE_SUPABASE_PROJECT_ID` — Supabase project ID

## Key pages

- `/` — Welcome / splash screen
- `/auth` — Login / signup
- `/dashboard` — User dashboard
- `/assignments` — Browse and complete assignments
- `/plans` — Subscription plans
- `/deposit` — Add funds
- `/withdraw` — Withdraw earnings
- `/referrals` — Referral program
- `/leaderboard` — Top earners

## Special demo account

- **Email**: jhony771@gmail.com  **Password**: umair.455
- Fully local (no Supabase needed) — intercepted in `src/contexts/AuthContext.tsx`
- Hardcoded stats: Balance Rs 76,123 | Pending 7 | Completed 104 | Referrals 77 | Streak 92 days | This week Rs 45,000
- Withdraw is unlocked (no fee gate), all three methods available

## APK download

- File: `public/downloads/assignearn.apk`
- Replace this file to update what users download from the welcome screen
- Welcome page "Download App" button links to `/downloads/assignearn.apk`

## User preferences

- Keep existing project structure and stack

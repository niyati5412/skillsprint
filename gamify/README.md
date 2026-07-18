# Ascend — Gamified Learning Platform

A frontend-only, hackathon-ready gamified learning experience platform. Built with React + Vite, Tailwind CSS, Framer Motion, Recharts, and Lucide icons.

## What's inside

**19 pages**, all connected with React Router and sharing one design system:

- Landing Page (animated hero, features, social proof, CTA)
- Auth (Login / Signup)
- Student Dashboard (XP, level, missions, leaderboard preview, analytics, heatmap, quick actions)
- Daily Missions (progress tracking, XP/coin toasts, Boss Challenge card)
- Leaderboard (podium + full ranking table, timeframe tabs)
- Achievements (tiered badge grid: bronze/silver/gold/platinum)
- Skill Tree (interactive node map with locked/active/mastered states)
- Learning Journey (timeline roadmap)
- Course Explorer (filterable course catalog)
- AI Mentor (chat interface with suggestion chips)
- Study Analytics (bar / radar / line charts)
- Study Calendar (monthly activity grid)
- Study Streak (full contribution heatmap, streak stats, freeze tokens)
- Challenges (Boss Challenges + friend duels)
- Rewards Store (Spin Wheel, Mystery Box, redeemable items)
- Friends (online status, XP, quick message)
- Notifications (typed activity feed)
- Profile (stats, XP bar, earned badges)
- Settings (account, theme, notifications, privacy toggles)

## Design system

- **Colors:** near-black void background, indigo/violet primary, cyan/mint accents, ember for streaks — all defined as Tailwind tokens in `tailwind.config.js`.
- **Type:** Space Grotesk (display), Inter (body), JetBrains Mono (all stats/XP/numbers — the app's signature "HUD" read-out treatment).
- **Components:** `GlassCard`, `Button`, `XPBar`, `AnimatedCounter`, `TierBadge`, `ProgressRing` in `src/components/ui`.
- **Motion:** Framer Motion for page transitions, hover states, staggered reveals, animated progress bars, spin wheel, and the active-nav pill.
- **Accessibility:** semantic headings, `aria-label`s on icon-only controls, visible focus rings, `role="progressbar"`/`role="img"` on charts and bars, `prefers-reduced-motion` respected globally.

## Run locally

```bash
npm install
npm run dev
```

Visit `http://localhost:5173`.

## Build for production

```bash
npm run build
npm run preview
```

Output goes to `dist/`.

## Deploy

This is a static Vite build — deploy `dist/` to Vercel, Netlify, or GitHub Pages:

**Vercel:** `npx vercel --prod` (framework preset: Vite, build command `npm run build`, output dir `dist`)

**Netlify:** drag-and-drop the `dist/` folder, or connect the repo with build command `npm run build` and publish directory `dist`.

## Notes for judges / graders

- All data is mocked in `src/data/mock.js` — swap this for a real API without touching any component.
- Every route under `/app/*` renders inside `AppShell`, which owns the sidebar, topbar, and page-transition wrapper — new pages just need one line in `App.jsx`.
- No backend, no auth is functional — this is intentionally frontend-only per the brief.

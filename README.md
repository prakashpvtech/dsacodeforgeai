# CodeForge AI

[![CI](https://github.com/prakashpvtech/dsacodeforgeai/actions/workflows/ci.yml/badge.svg)](https://github.com/prakashpvtech/dsacodeforgeai/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

**An AI-powered platform for practising data structures & algorithms** — solve coding
problems in an in-browser editor, compete in contests and battles, track progress with
gamification, and get help from an AI mentor. Built with **Next.js 16** and **TypeScript**.

> Runs locally with `npm run dev`. This is a portfolio / learning project.

---

## Features

- **Problems** — a catalog of DSA problems with difficulty levels, tags, and detailed statements.
- **Playground** — an in-browser code editor (Monaco) for writing and running solutions.
- **Contests & Battles** — timed contests and head-to-head coding battles.
- **Leaderboard & Gamification** — points, streaks, and rankings to keep practice engaging.
- **AI Mentor** — AI-assisted hints, explanations, and problem generation.
- **Solutions** — reference solutions and write-ups per problem.
- **Roadmap** — a structured learning path through DSA topics.
- **Anti-cheating** — safeguards around submissions.
- **Admin panel** — manage problems and platform settings (bcrypt-protected).

## Tech Stack

- **Framework:** Next.js 16 (App Router), React 19, TypeScript
- **Editor:** Monaco Editor (`@monaco-editor/react`)
- **State:** Zustand
- **Styling:** Tailwind CSS v4, Framer Motion, `lucide-react`
- **Auth:** bcryptjs (admin credentials)
- **Testing:** Jest + Testing Library (`ts-jest`)
- **Deploy:** Netlify (`netlify.toml`)

## Getting Started

**Prerequisites:** Node.js 20+.

```bash
# 1. Install dependencies
npm install

# 2. Configure environment (for the admin panel)
cp .env.example .env.local
# then edit .env.local — see "Environment Variables" below

# 3. Run the dev server
npm run dev
```

Open **http://localhost:3000**.

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `ADMIN_EMAIL` | For admin panel | Email used to sign in to the admin area. |
| `ADMIN_PASSWORD_HASH` | For admin panel | **bcrypt hash** of the admin password (never plaintext). Generate with `node -e "console.log(require('bcryptjs').hashSync('your-password', 10))"`. |

> Copy `.env.example` → `.env.local`. Real `.env*` files are gitignored and must never be committed.

## Scripts

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm test` | Jest test suite |

## Project Structure

```
dsacodeforgeai/
├── src/
│   ├── app/
│   │   ├── (auth)/          Authentication routes
│   │   ├── (marketing)/     Public/marketing pages
│   │   ├── (platform)/      App: problems, playground, contests, battles,
│   │   │                    leaderboard, dashboard, profile, roadmap, admin
│   │   └── api/             Route handlers
│   ├── features/           Feature modules (problems, playground, contests,
│   │                       gamification, ai-mentor, anti-cheating, admin, …)
│   ├── components/         Shared UI components
│   ├── lib/                Utilities, data, and core logic
│   ├── types/              Shared TypeScript types
│   └── utils/              Helpers
├── public/                 Static assets
├── next.config.ts
└── netlify.toml
```

## License

MIT — see [LICENSE](LICENSE).

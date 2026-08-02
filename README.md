# The Advocate Room RPG prototype

A Next.js + TypeScript role-playing prototype based on Chapter 5, “The Split.” It combines cinematic scene slots, D&D-inspired d20 reflection rolls, caregiver resource stats, meaningful consequences, retries, and an adaptive ending.

## Run locally

Install dependencies, then start the dev server:

```powershell
npm install
npm run dev
```

Then open `http://localhost:3000`.

## Build

```powershell
npm run build
```

## Deploy on Vercel

Connect the repository to Vercel. Vercel will detect Next.js and run `npm run build` automatically. Static assets (cinematic clips) live in `public/media` and are served from `/media`.

## Prototype boundaries

- Educational reflection, not medical advice.
- No choice labels the player as a good or bad caregiver.
- Stats represent immediate narrative effects, not clinical assessments.
- AI-generated people should be fictional or used with documented consent.

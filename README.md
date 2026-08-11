# Fantasy 5 Odds Lab (personal)

A personal, mobile-friendly probability sandbox for California Fantasy 5. It shows
number "moods" (hot / cold / overdue) from a real year of draws, picks numbers for you,
tracks your bet/win/loss, and makes the odds physical — all built to be honest.

Every ticket is 1 in 575,757. Nothing in this app changes that. Fantasy 5 is
pari-mutuel and returns about 50¢ of every $1 to players as prizes, so over time
playing costs money by design. For personal insight and entertainment only.
Not gambling advice. Verify numbers and prizes at calottery.com.

## What's inside
- Number moods: hottest / coldest / most overdue, each with an honest debunk
- One-tap "Pick for me" with two modes that produce identical odds
- "The real odds": makes 1-in-575,757 physical, defuses the "1 in 9 any prize" stat
- Draw log with readable dates (e.g. "August 11, 2026"), validation, staleness warning
- Money tracker showing your net alongside the ~50% house edge
- Seed data: 365 real CA Fantasy 5 draws, Aug 11 2025 – Aug 10 2026

## Run locally
```bash
npm install
npm run dev
```

## Deploy to Vercel (all in the browser, ~2 min)
1. Create a new GitHub repo and upload every file in this folder (keep the folder
   structure — the `public/` folder must stay a folder).
2. Go to vercel.com → Add New… → Project → import that repo.
3. Framework preset auto-detects as Vite. Click Deploy. You get a live URL.

## Add to iPhone home screen
1. Open the live Vercel URL in Safari (must be Safari, not Chrome).
2. Tap the Share button (square with an up-arrow).
3. Tap Add to Home Screen → Add. It installs as "Odds Lab" and opens full-screen.

## Updating after the first deploy
- To change the app: edit `App.jsx` in your GitHub repo (pencil icon → paste → commit).
  Vercel auto-redeploys in about a minute.
- To make added draws permanent: in the app, open "Show all draws," and paste new
  lines into the `SEED` block near the top of `App.jsx` in the format `YYYY-MM-DD,n-n-n-n-n`.
  Adding a draw in the app is instant but temporary (it resets when you reload); editing the
  `SEED` block is what makes it permanent.

## One-time edit: point the in-app README link at your repo
Near the top of `App.jsx` there's a line `const README_URL = "...YOUR-USERNAME..."`.
After you create your GitHub repo, replace `YOUR-USERNAME` with your actual GitHub
username (and the repo name if you changed it) so the "SEED block" link inside the
app's Draw log opens this file. Commit, and Vercel redeploys.

## Icon / PWA files (must be at the repo root AND in public/)
`icon-180.png`, `icon-192.png`, `icon-512.png`, `manifest.webmanifest`, `styles.css`,
and the `public/` folder (Vite copies `public/` to the site root on build). Keep both copies.

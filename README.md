# dumdumsmart — Roblox Scripter & Builder Portfolio

Red/black/blue "alert console" themed portfolio.
React + Vite + Tailwind CSS + Framer Motion + Lucide. No backend.

## Setup

```bash
npm install
npm run dev
```

## Customize

| What | Where |
|---|---|
| Name, email, Discord username, Roblox link, hero text, stats | `src/data/profile.js` |
| YouTube showcases (paste video IDs, set `featured`) | `src/data/projects.js` |
| Skill cards | `src/data/skills.js` |
| Customer reviews (name, stars 1-5, text) | `src/data/reviews.js` |
| Theme colors | `tailwind.config.js` (`crimson`, `blaze`, `bolt`, `ice`, `ink`, `panel`) |

## Discord

There's no invite link required — every Discord button copies the
username `dumdumsmart` to the visitor's clipboard. If you make a
server later, paste the invite into `discordInvite` in
`src/data/profile.js` and add a join button wherever you want.

## Build

```bash
npm run build
npm run preview
```

Wired in for you: Roblox profile (522553861) on the hero, contact, and footer; Discord buttons copy dumdumsmart to the clipboard with a "Copied!" confirmation; the SCP Control System is the featured (double-width) showcase with the ITD room, Star Wars flight system, and runway lights below it. Still placeholder: your email in src/data/profile.js, and the example reviews in src/data/reviews.js — swap those for real client feedback when you have it.


## Latest Content Updates

- Added Discord: `dumdumsmart`
- Added email: `abj404040@gmail.com`
- Added Roblox profile link
- Added Movement System YouTube showcase
- Added Cuffing System YouTube showcase
- Added Movement System review
- Updated pricing to `$10-$20/hr` with base project pricing available and open negotiations

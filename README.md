# Combat! Tactical Companion (Vol. 1)

Modular React + Vite digital tabletop companion for **Combat!** (Compass Games, Scenario Book v1.36).

## Included Features
- **Front Page Scenario Dossier (Missions 1–12):** Full historical briefings, map layouts, U.S. vs. German Orders of Battle, special rules, and victory conditions.
- **Full-Width Tactical Map Boards (`public/maps/`):** Pre-loaded with Map 1 (*The Farmhouse*), Map 2 (*The Hill*), Map 3 (*The Village*), and Map 4 (*The Hedgerows*), plus custom `.ZIP`/image upload support.
- **35×19 Flat-Top Hex Grid (`0101`–`3519`):** Snap-to-hex counter drag-and-drop, stack fan-out, live Hex HUD, and collapsible Grid Calibration Console with `localStorage` persistence.
- **Counter-First Roster & 2.5× Hover Loupe:** Mount your `Combat Vol. 1 Counters.zip` directly in the browser to render official soldier counters, status markers, dice faces, and front/back (`F` hotkey) Character Cards.
- **PC & iPad Viewport Switcher + Undo Stack:** Built-in layout switcher for desktop and iPad screens plus one-click move undo.

## Quick Start & Deploy to Vercel
```bash
npm install
npm run dev
```

To deploy on **Vercel**:
1. Push this repository to your private GitHub repo (`Combat`).
2. Import the `Combat` repo in Vercel (Framework Preset: **Vite**, Build Command: `npm run build`, Output Directory: `dist`).
3. Click **Deploy**.

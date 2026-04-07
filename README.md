# Care Connect (ZIP → map demo)

Minimal MVP: enter a **ZIP code** on the home page, then see a **Leaflet** map centered on that ZIP with **demo care facilities** as markers and a matching list. **No database, login, or API.**

## Stack

- Next.js (App Router), React, Tailwind CSS  
- [Leaflet](https://leafletjs.com/) + OpenStreetMap tiles  

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Demo ZIP codes

These are built into `src/data/zip-centroids.ts` and `src/data/demo-facilities.ts`:

| ZIP | Area |
|-----|------|
| **02864** | Cumberland, RI |
| **02903** | Providence, RI |
| **02886** | Warwick, RI |
| **06511** | New Haven, CT |
| **02108** | Boston, MA |
| 02840 | Newport, RI (extra) |
| 02445 | Brookline, MA (extra) |

Unknown ZIPs show a friendly message with suggested codes.

## Project layout

- `src/data/zip-centroids.ts` — ZIP → map center (lat/lng)  
- `src/data/demo-facilities.ts` — fake facilities per ZIP  
- `src/lib/facilities.ts` — normalize ZIP, lookups  
- `src/components/CareMap.tsx` — client map (markers, popups, fit bounds)  
- `src/app/page.tsx` — home + ZIP form  
- `src/app/search/page.tsx` — `/search?zip=…` results  

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Development server |
| `npm run build` / `npm start` | Production |

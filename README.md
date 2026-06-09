# 🍴 Taste of Temescal

> **⚠️ DEMO PROTOTYPE.** This is a **demonstration prototype** for the *Taste of Temescal*
> food-festival event in Oakland's Temescal district. It is **not an official site**. All
> vendors, events, times, prices, and locations are **sample/mock data** for illustration
> only and do not represent a real schedule.

A light-themed, single-page React app that reimagines a conference schedule tracker as a
two-day neighborhood food festival: browse the lineup, filter by category, explore the venue
map, and save events to your personal plate.

## Credits & prototype lineage

This project's structure and UI patterns are based on / inspired by the
**[junctor/hackertracker-web](https://github.com/junctor/hackertracker-web)** prototype — a
browser companion for hacker-conference schedules. Full credit to that project and its author
for the original concept and component patterns, which were adapted here for a food-festival
theme with a light visual design.

- Upstream project: https://github.com/junctor/hackertracker-web
- Upstream license: MIT (see [`LICENSE`](./LICENSE), propagated from upstream)

## Features

- 🏠 **Home** — festival hero, highlights, featured events, and the vendor roster
- 🗓️ **Schedule** — day tabs, live search, and category / type filters
- 🗺️ **Map** — illustrated venue map with clickable stops showing each location's lineup
- ❤️ **My Plate** — save events locally (persists via `localStorage`)

## Tech stack

| Layer    | Tech                                       |
|----------|--------------------------------------------|
| UI       | React 18, React Router 6                   |
| Build    | Vite 5, TypeScript 5                       |
| Styling  | Tailwind CSS 3                             |
| Icons    | lucide-react                               |
| Data     | Static mock data (`src/data/festival.ts`)  |

No backend, API keys, or external services — the app runs entirely on bundled static data.

## Getting started

### With Docker (recommended)

```bash
docker compose up --build
# open http://localhost:5173
```

### With Node directly

```bash
npm install
npm run dev      # dev server at http://localhost:5173
npm run build    # type-check + production build to dist/
npm run preview  # preview the production build
```

## Project structure

```
taste_of_temescal/
├── Dockerfile / docker-compose.yml   # containerized dev server (port 5173)
├── index.html                        # Vite entry
├── src/
│   ├── main.tsx / App.tsx            # bootstrap + router
│   ├── index.css                     # Tailwind layers + light theme classes
│   ├── types/index.ts                # domain model (Vendor, FoodEvent, etc.)
│   ├── data/festival.ts              # ALL mock data — single source of truth
│   ├── hooks/useBookmarks.ts         # localStorage bookmark state
│   ├── components/                   # Navbar, EventCard, FilterBar
│   └── pages/                        # Home, Schedule, Map, Bookmarks
├── LICENSE                           # MIT (propagated from junctor/hackertracker-web)
└── README.md
```

## Data notes

Events use a simplified ticketing model rather than dollar prices:

- `free` — open to all, no pass required
- `included` — covered by a festival pass
- `included+` — covered by a premium / add-on pass

## License

Released under the MIT License — see [`LICENSE`](./LICENSE), propagated from the upstream
[junctor/hackertracker-web](https://github.com/junctor/hackertracker-web) project.

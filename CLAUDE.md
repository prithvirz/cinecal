# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

CineCal — an Indian movie & OTT release calendar tracker. Single-page static app, no build system, no server, no package.json. Open `index.html` directly in a browser to run.

## Architecture

Three files, no framework dependencies:

- **`app.js`** — All application logic. `MOVIES_DATABASE` array (hardcoded ~27 movie objects) is the single source of truth. Three global state variables drive the entire UI: `MOVIES_DATABASE`, `currentFilters` (release type, region, language, platform, search query), `activeWatchlist` (persisted to `localStorage`).
- **`index.html`** — Static HTML shell. Dynamic content (movie cards, watchlist drawer, details modal) is injected by `app.js`. Hero spotlight section uses `movie_theater_backdrop.png` as background.
- **`styles.css`** — Full styling. Dark theme using Shadcn Zinc palette + CSS variables. OTT platform colors defined in `:root`.

## Key Data Flow

1. On load: `initDailyDates()` sets today's date → `selectDynamicSpotlight()` picks the most relevant movie (today's release, or nearest upcoming, or nearest past) → `filterAndRender()` applies filters and renders cards.
2. Filters/search update `currentFilters` → `filterAndRender()` re-runs → cards re-render with a 7-day rolling window (±3 days from today) when no search query is active.
3. Midnight rollover: `checkMidnightRollover()` polls every 10s, refreshes the feed when the date changes.
4. Watchlist: toggled via `toggleWatchlist()`, synced to `localStorage`, updates UI badges and drawer.

## Movie Data Model

Each movie object has: `id`, `title`, `tagline`, `synopsis`, `genres[]`, `languages[]`, `director`, `cast[]`, `theatricalDate`, `ottPlatform`, `ottDate`, `releaseType` (`"theatrical-first"` | `"direct-to-ott"`), `poster`, `backdrop`, `hypeScore`, `featured`, `region` (`"indian"` | `"international"`).

## Assets

Poster images in `assets/images/`. The `movie_theater_backdrop.png` is reused as backdrop for most movies and the hero section. Individual poster files (`ramayana_poster.png`, `king_poster.png`, `toxic_poster.png`) are assigned to specific featured movies.

## OTT Platforms

Seven supported: Netflix, Prime Video, Disney+ Hotstar, Zee5, SonyLIV, JioCinema, Apple TV+. Each has a color in CSS variables and a config entry in `OTT_PLATFORMS` array.

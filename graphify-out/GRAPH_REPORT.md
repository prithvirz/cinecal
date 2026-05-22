# Graph Report - movies roo  (2026-05-22)

## Corpus Check
- 3 files · ~123,077 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 84 nodes · 110 edges · 14 communities (8 shown, 6 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 2 edges (avg confidence: 0.9)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- [[_COMMUNITY_Community 0|Community 0]]
- [[_COMMUNITY_Community 1|Community 1]]
- [[_COMMUNITY_Community 2|Community 2]]
- [[_COMMUNITY_Community 3|Community 3]]
- [[_COMMUNITY_Community 4|Community 4]]
- [[_COMMUNITY_Community 5|Community 5]]
- [[_COMMUNITY_Community 6|Community 6]]
- [[_COMMUNITY_Community 7|Community 7]]
- [[_COMMUNITY_Community 8|Community 8]]
- [[_COMMUNITY_Community 9|Community 9]]
- [[_COMMUNITY_Community 10|Community 10]]
- [[_COMMUNITY_Community 11|Community 11]]
- [[_COMMUNITY_Community 12|Community 12]]
- [[_COMMUNITY_Community 13|Community 13]]

## God Nodes (most connected - your core abstractions)
1. `Movies Database` - 7 edges
2. `getDaysDiff()` - 6 edges
3. `startHeroCountdown()` - 6 edges
4. `Spotlight Hero Card` - 6 edges
5. `fetchMoviesWithCache()` - 5 edges
6. `checkMidnightRollover()` - 4 edges
7. `setSpotlight()` - 4 edges
8. `filterAndRender()` - 4 edges
9. `Filter & Search System` - 4 edges
10. `Watchlist Manager` - 4 edges

## Surprising Connections (you probably didn't know these)
- `Bento Grid Dashboard` --references--> `Spotlight Hero Card`  [EXTRACTED]
  index.html → app.js
- `Movie Theater Backdrop Image` --rationale_for--> `Cinema Visual Theme`  [INFERRED]
  assets/images/movie_theater_backdrop.png → index.html
- `CineCal Core Logic` --implements--> `CineCal Application`  [EXTRACTED]
  app.js → index.html
- `The Boroughs Poster Image` --references--> `The Boroughs Movie`  [EXTRACTED]
  assets/images/king_poster.png → app.js
- `Ramayana Part 1 Poster Image` --references--> `Ramayana Part 1 Movie`  [EXTRACTED]
  assets/images/ramayana_poster.png → app.js

## Hyperedges (group relationships)
- **Movie Display Lifecycle** — movies_database, filter_system, card_renderer, modal_details, spotlight_hero [INFERRED 0.85]
- **User Interaction System** — watchlist_manager, filter_system, modal_details, spotlight_hero [INFERRED 0.85]

## Communities (14 total, 6 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.22
Nodes (14): Bento Grid Dashboard, Movie Card Renderer, CineCal Application, CineCal Core Logic, Countdown Timer, Filter & Search System, Global State Variables, Midnight Rollover Handler (+6 more)

### Community 1 - "Community 1"
Cohesion: 0.10
Nodes (11): activeWatchlist, currentFilters, HARDCODED_MOVIES, initialSpotlight, LANGUAGES, MOVIES_DATABASE, OTT_PLATFORMS, PLATFORM_COLORS (+3 more)

### Community 2 - "Community 2"
Cohesion: 0.28
Nodes (9): getActiveReleaseDate(), getBannerHTML(), getDaysDiff(), getMovieStatusText(), getPrimaryReleaseDate(), getPrimaryReleaseDateObj(), getRelativeDateText(), restoreCountdownHTML() (+1 more)

### Community 3 - "Community 3"
Cohesion: 0.22
Nodes (9): checkMidnightRollover(), filterAndRender(), formatDateString(), generateCardsHTML(), initDailyDates(), openModal(), renderGridView(), setSpotlight() (+1 more)

### Community 4 - "Community 4"
Cohesion: 0.25
Nodes (6): Architecture, Assets, Key Data Flow, Movie Data Model, OTT Platforms, Project

### Community 5 - "Community 5"
Cohesion: 0.67
Nodes (3): initWatchlist(), toggleWatchlist(), updateWatchlistUI()

### Community 12 - "Community 12"
Cohesion: 0.40
Nodes (5): fetchMoviesWithCache(), fetchTmdbMovies(), getCachedMovies(), getTmdbApiKey(), setCachedMovies()

### Community 13 - "Community 13"
Cohesion: 0.67
Nodes (3): hideApiKeyPrompt(), setTmdbApiKey(), submitApiKey()

## Knowledge Gaps
- **25 isolated node(s):** `HARDCODED_MOVIES`, `MOVIES_DATABASE`, `TMDB_CONFIG`, `TMDB_GENRES`, `TMDB_LANG_MAP` (+20 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What connects `HARDCODED_MOVIES`, `MOVIES_DATABASE`, `TMDB_CONFIG` to the rest of the system?**
  _30 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._
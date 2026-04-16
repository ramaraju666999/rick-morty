# Rick & Morty Characters — Technical Interview Assignment

> **Stack:** React 18 · Vite 5 · TypeScript 5 · MUI v5 · Axios

## Getting Started

```bash
npm install
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173).

## Features

- Browse all Rick & Morty characters fetched from the public API
- **Filter by status** (Alive / Dead) via a MUI Select dropdown
- **Filter by name** via a debounced text input (400 ms delay — keeps API calls minimal)
- **Pagination** — mirrors the API's page-based structure; resets to page 1 on any filter change
- Skeleton loading placeholders so the layout never jumps
- Dark theme inspired by the show's portal-green colour palette

## Project Structure

```
src/
├── components/
│   └── Character/          # Presentational card — React.memo wrapped
│       ├── Character.tsx
│       ├── Character.types.ts
│       └── index.ts
├── constants/
│   ├── api.ts              # API base URL, endpoints, status options, debounce delay
│   └── app.ts              # UI strings, status → MUI colour map
├── hooks/
│   ├── useCharacters.ts    # Data-fetching hook (axios + error handling)
│   └── useDebounce.ts      # Generic debounce hook
├── pages/
│   └── CharactersPage/     # Container — owns page/name/status state
│       ├── CharactersPage.tsx
│       └── index.ts
├── types/
│   └── character.types.ts  # Character, ApiResponse, StatusFilter
├── utils/
│   └── buildCharacterUrl.ts # Builds query URL from filter state
├── App.tsx                 # MUI ThemeProvider + CssBaseline
└── main.tsx
```

## Key Decisions

| Topic | Decision |
|---|---|
| State management | `useState` + `useCallback` — no external store needed for this scope |
| API calls | `axios` inside a custom `useCharacters` hook; 404 → empty state, not error |
| Performance | `React.memo` on `Character`, `useCallback` on all handlers, debounced name input |
| Optional chaining | Used throughout (`character?.name`, `data?.info?.pages`, etc.) to guard against unexpected API shapes |
| Constants | All magic strings/numbers live in `src/constants/` |
| Types | Strict TypeScript; `StatusFilter` union type enforces valid values at compile time |

# AGENTS.md

## Project
- Small Bun + TypeScript (ESM) CLI app (`type: module`); current entrypoint is `index.ts`.
- `README.md` is the product spec (Spanish UI): menu-driven weather CLI (default city, list cities, add/search city, delete city, set default, °C/°F setting) and a future compiled binary.
- No test, lint, format, build, or CI scripts/config are defined yet.

## Commands
- Install deps: `bun install`
- Run app: `bun index.ts`
- Typecheck: `bun run typecheck` (runs `bun check`, not `tsc`)

## Implementation notes
- Weather data flow (from `README.md`): geocode city name via Open-Meteo Geocoding API, then fetch forecast from Open-Meteo Forecast API using returned latitude/longitude.
  - Example: `https://geocoding-api.open-meteo.com/v1/search?name=Ottawa&count=1&language=es&format=json`
  - Example: `https://api.open-meteo.com/v1/forecast?latitude=45.41117&longitude=-75.69812&current=temperature_2m`
- Keep user-facing CLI text in Spanish to match the README/menu spec.
- TypeScript is strict with bundler-style module resolution (`moduleResolution: bundler`, `allowImportingTsExtensions: true`, `verbatimModuleSyntax: true`, `noEmit: true`); use ESM imports and Bun-compatible TS patterns.

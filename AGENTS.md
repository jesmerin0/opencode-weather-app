# AGENTS.md

## Project
- Small Bun + TypeScript (ESM) CLI app (`type: module`); entrypoint is `index.ts`.
- `README.md` is the product spec (Spanish UI): menu-driven weather CLI (default city, list cities, add/search city, delete city, set default, °C/°F toggle) and a compiled binary.
- Modules: `src/ui.ts` (menu/input), `src/actions.ts` (option handlers), `src/api.ts` (Open-Meteo), `src/storage.ts` (global config), `src/colors.ts` (ANSI colors), `src/types.ts`.
- Colors use `Bun.color(color, "ansi")` with `\x1b[0m` reset; Bun disables them when `NO_COLOR` is set, `FORCE_COLOR=0`, or `TERM=dumb`. `FORCE_COLOR=1` overrides all of those.
- Config lives globally at `~/.config/weather-cli/config.json` (`%USERPROFILE%\.config\weather-cli\config.json` on Windows); created on first run. Stores `defaultCity`, `cities`, `unit`.
- No test, lint, format, or CI scripts/config are defined yet (tests planned later).

## Commands
- Install deps: `bun install`
- Run app: `bun index.ts`
- Typecheck: `bun run typecheck` (runs `bun check`, not `tsc`)
- Build executable: `bun build ./index.ts --compile --outfile weather-cli` (produces `weather-cli.exe` on Windows, ~160 MB; do not commit the binary)

## Implementation notes
- Weather data flow (from `README.md`): geocode city name via Open-Meteo Geocoding API, then fetch forecast from Open-Meteo Forecast API using returned latitude/longitude.
  - Example: `https://geocoding-api.open-meteo.com/v1/search?name=Ottawa&count=1&language=es&format=json`
  - Example: `https://api.open-meteo.com/v1/forecast?latitude=45.41117&longitude=-75.69812&current=temperature_2m`
- Keep user-facing CLI text in Spanish to match the README/menu spec.
- TypeScript is strict with bundler-style module resolution (`moduleResolution: bundler`, `allowImportingTsExtensions: true`, `verbatimModuleSyntax: true`, `noEmit: true`); use ESM imports and Bun-compatible TS patterns.

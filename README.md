# Test Dev Ops

Minimal Express app ready for CI/CD later (tests, linting, scripts).

## Run

1. Copy `.env.example` to `.env` and adjust.
2. Install deps: `npm ci` (or `npm install`)
3. Dev: `npm run dev`
4. Prod: `npm start`

## Endpoints

- GET `/healthz` -> status
- GET `/version` -> package version
- GET `/` -> OK

## Scripts

- `npm test` run tests
- `npm run lint` lint
- `npm run format` format code

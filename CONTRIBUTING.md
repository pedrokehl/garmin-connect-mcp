# Contributing

Contributions are welcome — bug fixes, new official Garmin Connect Personal API endpoints, client setup docs, and security or portability improvements.

For architecture details, coding conventions, and the tool-authoring checklist, see [AGENTS.md](AGENTS.md).

## Scope

This server is intentionally small, stateless, and read-only:

- **Official Personal API only.** Every tool wraps an endpoint from the official Garmin Connect Personal API. PRs that scrape Garmin Connect web endpoints or add unofficial/undocumented write actions won't be merged.
- **Read-only, single-user, stateless.** No workout uploads, no database/session storage, and no dynamic client registration for OAuth.
- **Web-standard HTTP path.** Anything reachable from `src/http.ts` must avoid Node-only APIs (`node:*`, `Buffer`, `process.env`) so it keeps running on Vercel, Cloudflare Workers, Netlify, and Deno (`test/portability.test.ts` enforces this).
- **Stay on TypeScript 6 for now.** Keep `typescript` on `^6` until Vercel's production builder supports TypeScript 7 (details in [AGENTS.md](AGENTS.md#stay-on-typescript-6-vercel-cant-use-typescript-7-yet)).

If you have a larger change in mind, open an issue first to align on the approach.

## Local setup

Requires Node.js 22–26.

```bash
npm install
npm run typecheck
npm test
```

All unit and integration tests mock Garmin and run offline.

To verify changes against the real Garmin Connect Personal API, copy `.env.example` to `.env`, set `GARMIN_API_KEY`, and run:

```bash
npm run smoke
```

The smoke script calls every tool and prints only response shapes (never your values or tokens).

## Adding a Garmin endpoint

When Garmin adds or updates a Personal API endpoint, follow the checklist in [AGENTS.md](AGENTS.md#adding-or-updating-a-tool):

1. Add the tool definition under `src/tools/` with units, limits, and sibling-tool guidance in its description.
2. Add the endpoint to `SPEC_ENDPOINTS` and a test case to `CASES` in `test/tools.test.ts`, and update tool counts across tests and docs.
3. Add the tool to `scripts/smoke.ts` and the **Tools** table in `README.md`.

## Pull requests

- Keep PRs small and focused, with tests covering your change.
- Run `npm run typecheck && npm test` before opening the PR.
- **Never include secrets or personal health data** (`GARMIN_API_KEY`, `MCP_AUTH_TOKEN`, `MCP_OAUTH_CLIENT_SECRET`, JWTs, or raw Garmin responses) in issues, PRs, or test fixtures.

## Security issues

Please do not open a public issue for a security vulnerability. Report it privately through [GitHub Security Advisories](https://github.com/pedrokehl/garmin-connect-mcp/security/advisories/new).

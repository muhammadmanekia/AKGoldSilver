# AK Gold & Silver

Faithful rebuild of https://www.akgoldandsilvertx.com/ (owner-authorized). See PRODUCT.md.

## Layout
- `web/`: Next.js (App Router, TypeScript, src/ dir). API routes live in `web/src/app/api/`. No separate backend.
- `PRODUCT.md`: scope and open questions.

## Commands
Run from `web/`:
- `cd web && npm run dev`
- `cd web && npm run build`
- `cd web && npm run lint`
- `cd web && npm test`
- `cd web && npm run typecheck`

## Conventions
- Match the live site exactly (look, copy, behavior).
- Keep URL paths identical to the live site (e.g. `/precious-metals---bullion`).
- No extra packages without a reason.
- Never commit .env files.

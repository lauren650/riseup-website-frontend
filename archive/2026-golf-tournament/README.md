# 2026 RiseUp Golf Tournament (archived)

This folder preserves the 2026 public golf tournament page after it was removed from the live site.

## Contents

- `page.tsx` — original Next.js page previously served at `/golf-tournament`
- `golf-tournament-config.ts` — golf-only constants previously exported from `src/lib/site-config.ts`

## Restore for a future season (e.g. 2027)

1. Copy `page.tsx` to `src/app/(public)/golf-tournament/page.tsx` and update the year, date, and course details.
2. Restore the exports from `golf-tournament-config.ts` into `src/lib/site-config.ts`.
3. Re-add public links and promotion (footer Support links, Ways to Give card, and any homepage or nav mentions).
4. If the page embeds a GiveButter widget, hide the floating donate button on `/golf-tournament` in `src/app/(public)/public-layout-client.tsx` so the two widgets do not conflict.

This archive sits outside `src/app/`, so Next.js does not serve it as a route. TypeScript and ESLint ignore `archive/` so the preserved files do not affect builds.

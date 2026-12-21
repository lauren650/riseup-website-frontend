/**
 * Archived golf tournament configuration from the 2026 public page.
 * These values previously lived in `src/lib/site-config.ts`.
 *
 * Restore with the page when bringing the tournament back (e.g. 2027):
 * 1. Copy `page.tsx` to `src/app/(public)/golf-tournament/page.tsx`
 * 2. Restore these exports in `src/lib/site-config.ts`
 * 3. Re-add public links (footer, Ways to Give, etc.)
 */

/**
 * On-page anchor for golf tournament registration (GiveButter widget section).
 */
export const GOLF_TOURNAMENT_REGISTER_URL = '#register';

/**
 * GiveButter widget ID for golf tournament ticket purchases.
 * Set NEXT_PUBLIC_GOLF_TOURNAMENT_GIVEBUTTER_WIDGET_ID in .env.local to override.
 */
export const GOLF_TOURNAMENT_GIVEBUTTER_WIDGET_ID =
  process.env.NEXT_PUBLIC_GOLF_TOURNAMENT_GIVEBUTTER_WIDGET_ID ?? 'LxGK8b';

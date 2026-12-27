/**
 * This site's Tyashin brand kit, read at RUNTIME (server only): a logo or colour
 * changed in the Tyashin admin reaches every page within about 5 minutes, with
 * no rebuild. Brand kit first, the site's own design as fallback
 * (tyashin-platform CLAUDE.md §15h). Never throws.
 */
import { cache } from 'react';
import { parseBrandKit, type BrandKit, type SitePalette } from './brand-kit-css';

/** This site's Tyashin project (a public id). */
const TYASHIN_PROJECT_ID = '6a9107c55814a1e374bebf28';
const EMPTY: BrandKit = { logo: {}, colors: {} };

export const getBrandKit = cache(async (): Promise<BrandKit> => {
  const origin = (process.env.TYASHIN_API_URL || 'https://website-api.tyashin.com').replace(/\/+$/, '');
  try {
    const res = await fetch(`${origin}/api/v1/public/brand-kit.json?projectId=${TYASHIN_PROJECT_ID}`, {
      next: { revalidate: 300 },
      // A cold API answers in about 5 s. This runs at build or in background
      // revalidation, so wait: a short timeout bakes the fallback into the page.
      signal: AbortSignal.timeout(10_000),
    });
    return res.ok ? parseBrandKit(await res.json()) : EMPTY;
  } catch {
    return EMPTY;
  }
});

/** Which of this site's tokens each brand-kit colour drives. */
export const SITE_PALETTE: SitePalette = {
  designed: {
    primary: '#B76E93',
    accent: '#C3A265',
    background: '#FBF9F6',
    surface: '#F6E9EF',
    text: '#1D1519',
    textMuted: '#6F5F68',
    border: '#EADFE4',
  },
  tokens: {
    primary: ['--rose-deep|hsl', '--ring|hsl'],
    accent: ['--gold|hsl'],
    background: ['--background|hsl'],
    surface: ['--secondary|hsl', '--blush|hsl'],
    text: ['--foreground|hsl', '--card-foreground|hsl', '--popover-foreground|hsl'],
    textMuted: ['--muted-foreground|hsl'],
    border: ['--border|hsl', '--input|hsl'],
  },
  primaryDeep: ['--sage|hsl'],
};

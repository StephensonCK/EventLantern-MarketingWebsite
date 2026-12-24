// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { SITE_URL, SIGNUP_URL } from './src/config';
import { pageDates } from './src/lib/page-dates.mjs';
import { blogDates } from './src/lib/heycatch.mjs';

// HeyCatch reserves single-character paths for channel attribution. GitHub Pages has no redirect
// rules, so Astro writes a forwarding page for each. The query string is the attribution.
const catchPlatforms = {
  x: 'x',
  f: 'facebook',
  i: 'instagram',
  r: 'reddit',
  l: 'linkedin',
  t: 'tiktok',
  y: 'youtube',
  h: 'threads',
  p: 'pinterest',
};
const catchRedirects = Object.fromEntries(
  [...'abcdefghijklmnopqrstuvwxyz0123456789'].map((char) => {
    const source = catchPlatforms[char] ? `utm_source=${catchPlatforms[char]}&` : '';
    return [`/${char}`, `/?${source}utm_campaign=heycatch&utm_content=${char}`];
  }),
);

export default defineConfig({
  site: SITE_URL,
  // Static replacement for the old Netlify /signup redirect: Astro writes a forwarding page.
  redirects: { '/signup': SIGNUP_URL, ...catchRedirects },
  integrations: [
    sitemap({
      // lastmod is the date the page's own content last changed, never the build date.
      // Blog pages have no git history of their own, so their dates come from HeyCatch.
      async serialize(item) {
        const path = new URL(item.url).pathname;
        const dates = path.startsWith('/blog/') ? await blogDates(path) : pageDates(path);
        return dates ? { ...item, lastmod: dates.modified } : item;
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});

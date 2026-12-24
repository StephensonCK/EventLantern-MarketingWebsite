// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { SITE_URL, SIGNUP_URL } from './src/config';
import { pageDates } from './src/lib/page-dates.mjs';

export default defineConfig({
  site: SITE_URL,
  // Static replacement for the old Netlify /signup redirect: Astro writes a forwarding page.
  redirects: { '/signup': SIGNUP_URL },
  integrations: [
    sitemap({
      // lastmod is the date the page's own content last changed, never the build date.
      serialize(item) {
        const dates = pageDates(new URL(item.url).pathname);
        return dates ? { ...item, lastmod: dates.modified } : item;
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});

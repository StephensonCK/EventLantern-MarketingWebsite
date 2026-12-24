// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { SITE_URL, SIGNUP_URL } from './src/config';
import { pageDates } from './src/lib/page-dates.mjs';
import { blogDates } from './src/lib/heycatch.mjs';

export default defineConfig({
  site: SITE_URL,
  // Static replacement for the old Netlify /signup redirect: Astro writes a forwarding page.
  redirects: { '/signup': SIGNUP_URL },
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

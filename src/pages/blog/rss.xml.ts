import type { APIRoute } from 'astro';
import { SITE_URL } from '../../config';
import { getPosts } from '../../lib/heycatch.mjs';

const escape = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// RSS 2.0 feed of the blog, newest first. Automations watch it to share new articles.
export const GET: APIRoute = async () => {
  const items = (await getPosts()).map((post) => {
    const link = `${SITE_URL}/blog/${post.slug}/`;
    const date = post.published ? `<pubDate>${new Date(post.published).toUTCString()}</pubDate>` : '';
    return `<item><title>${escape(post.title)}</title><link>${link}</link><guid>${link}</guid><description>${escape(post.excerpt)}</description>${date}</item>`;
  });

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>EventLantern Blog</title><link>${SITE_URL}/blog/</link><description>Articles for event organizers from EventLantern.</description><language>en</language>${items.join('')}</channel></rss>`,
    { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } }
  );
};

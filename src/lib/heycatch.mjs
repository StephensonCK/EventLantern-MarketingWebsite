// Blog articles from the HeyCatch API, fetched at build time only.
// HEYCATCH_API_KEY comes from the environment (a GitHub Actions secret in CI, .env locally).
// The API takes the key in the query string, so request URLs must never be logged or put in errors.
// Import this from page frontmatter and build config only, never from a client <script>.
import { existsSync } from 'node:fs';
import sanitizeHtml from 'sanitize-html';

const API_BASE = 'https://api.heycatch.ai/v1';
const PAGE_SIZE = 50;
// Articles HeyCatch still returns that must not appear on the site (off topic).
const HIDDEN_SLUGS = new Set(['speaker-management-systems-hardware-budget-stack']);

if (!process.env.HEYCATCH_API_KEY && existsSync('.env')) process.loadEnvFile('.env');

async function request(path, params = {}) {
  const url = new URL(API_BASE + path);
  for (const [name, value] of Object.entries(params)) url.searchParams.set(name, String(value));
  url.searchParams.set('key', process.env.HEYCATCH_API_KEY);

  for (let attempt = 1; ; attempt++) {
    let status = 'network error';
    try {
      const response = await fetch(url, { headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(20000) });
      if (response.ok) return await response.json();
      status = `HTTP ${response.status}`;
      if (response.status < 500 && response.status !== 429) attempt = Infinity;
    } catch {
      // Keep the generic status: the original error can carry the URL, and so the key.
    }
    if (attempt >= 3) throw new Error(`HeyCatch request ${path} failed: ${status}`);
    await new Promise((resolve) => setTimeout(resolve, attempt * 2000));
  }
}

const text = (value) => (typeof value === 'string' ? value.trim() : '');
const webUrl = (value) => {
  const candidate = text(value?.url ?? value);
  return /^https:\/\//i.test(candidate) ? candidate : '';
};
const isoDate = (value) => {
  const date = new Date(value || NaN);
  return Number.isNaN(date.getTime()) ? '' : date.toISOString();
};

/** Cut at a word boundary so the result fits in `max` characters. */
function clip(value, max) {
  if (value.length <= max) return value;
  const cut = value.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(' ') > 0 ? cut.lastIndexOf(' ') : cut.length).replace(/[\s,;:.–—-]+$/, '')}…`;
}

/** Sanitize the article body and keep headings in order under the page's own H1. */
function cleanBody(html) {
  const safe = sanitizeHtml(text(html), {
    allowedTags: [...sanitizeHtml.defaults.allowedTags, 'img'],
    allowedAttributes: {
      a: ['href', 'title', 'target', 'rel'],
      img: ['src', 'alt', 'width', 'height', 'loading'],
      th: ['colspan', 'rowspan', 'scope'],
      td: ['colspan', 'rowspan'],
      '*': ['id'],
    },
    allowedSchemes: ['https', 'http', 'mailto'],
    transformTags: {
      a: (tagName, attribs) => ({ tagName, attribs: attribs.target ? { ...attribs, rel: 'noopener noreferrer' } : attribs }),
      img: (tagName, attribs) => ({ tagName, attribs: { alt: '', ...attribs, loading: 'lazy' } }),
    },
  });
  let previous = 1;
  return safe
    .replace(/^\s*<h1[^>]*>[\s\S]*?<\/h1>/, '') // the page already shows the title
    .replace(/<h([1-6])([^>]*)>([\s\S]*?)<\/h\1>/g, (_, level, attributes, inner) => {
      previous = Math.max(2, Math.min(Number(level), previous + 1));
      return `<h${previous}${attributes}>${inner}</h${previous}>`;
    });
}

function toPost(summary, article) {
  const source = { ...summary, ...article };
  const body = cleanBody(source.content_html);
  const plain = sanitizeHtml(body.replace(/</g, ' <'), { allowedTags: [], allowedAttributes: {} })
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
  const title = text(source.title);
  const summaryText = text(source.meta_description) || clip(plain, 160);
  const published = isoDate(source.published) || isoDate(source.updated);

  // Search snippets: titles of 30-60 characters and descriptions of 110-160.
  let pageTitle = `${title} | EventLantern`;
  if (pageTitle.length > 60) pageTitle = clip(title, 60);
  if (pageTitle.length < 30) pageTitle = `${title} | EventLantern Blog`;
  let description = summaryText;
  if (description.length < 110) description = `${description.replace(/[.…]?$/, '.')} ${plain}`.trim();
  if (description.length < 110) description = `${description} Read more on the EventLantern blog for event organizers.`;

  return {
    slug: source.slug,
    title,
    pageTitle,
    description: clip(description, 160),
    excerpt: clip(summaryText, 200),
    body,
    published,
    updated: isoDate(source.updated) || published,
    readTime: Number.parseInt(source.read_time, 10) || Math.max(1, Math.round(plain.split(' ').length / 225)),
    image: webUrl(source.featured_image) || webUrl(source.hero_image_url),
  };
}

async function load() {
  if (!process.env.HEYCATCH_API_KEY) {
    // In CI, stop here: the last good deploy stays live instead of publishing an empty blog.
    if (process.env.CI) throw new Error('HEYCATCH_API_KEY is not set. Add it as a GitHub Actions secret.');
    console.warn('[blog] HEYCATCH_API_KEY is not set; building the blog with no articles.');
    return [];
  }

  const summaries = new Map();
  for (let offset = 0; offset < 5000; offset += PAGE_SIZE) {
    const data = await request('/articles', { limit: PAGE_SIZE, offset });
    if (!Array.isArray(data?.articles)) throw new Error('HeyCatch /articles returned no "articles" list.');
    for (const item of data.articles) {
      if (/^[a-z0-9][a-z0-9_-]*$/i.test(item?.slug ?? '') && text(item.title) && !HIDDEN_SLUGS.has(item.slug)) summaries.set(item.slug, item);
    }
    if (data.articles.length === 0 || offset + data.articles.length >= (data.total ?? 0)) break;
  }

  const posts = [];
  for (const summary of summaries.values()) {
    const data = await request(`/articles/${encodeURIComponent(summary.slug)}`);
    const article = data?.article ?? data;
    if (!text(article?.content_html)) throw new Error(`HeyCatch article "${summary.slug}" has no content_html.`);
    posts.push(toPost(summary, article));
  }
  return posts.sort((a, b) => b.published.localeCompare(a.published));
}

let cache;
/** Every published article, newest first. Fetched once per build. */
export function getPosts() {
  cache ??= load();
  return cache;
}

/** `{ published, modified }` for /blog and /blog/<slug>/, for the sitemap. */
export async function blogDates(route) {
  const slug = route.replace(/^\/blog\/?|\/$/g, '');
  const posts = await getPosts();
  const matches = slug ? posts.filter((post) => post.slug === slug) : posts;
  const modified = matches.map((post) => post.updated).filter(Boolean).sort().at(-1);
  return modified ? { published: matches.at(-1).published, modified } : undefined;
}

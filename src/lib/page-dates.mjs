// Real "published" and "last changed" dates for each page, read from git history.
// Used by the sitemap, the JSON-LD on a few pages, and scripts/indexnow.mjs.
// A page's dates come from its own file plus the data files it imports, so a layout or style
// change does not make every page look new. Needs full git history (fetch-depth: 0 in CI).
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';

const cache = new Map();

function sourceFiles(route) {
  const path = route.replace(/^\/|\/$/g, '');
  const dynamic = path.match(/^(solutions|resources|case-studies)\/.+/);
  const candidates = dynamic
    ? [`src/pages/${dynamic[1]}/[slug].astro`]
    : [`src/pages/${path || 'index'}.astro`, `src/pages/${path}/index.astro`];
  const page = candidates.find((file) => existsSync(file));
  if (!page) return [];
  const data = [...readFileSync(page, 'utf8').matchAll(/data\/([\w-]+)['"]/g)].map((m) => `src/data/${m[1]}.ts`);
  return [page, ...data];
}

/** `{ published, modified }` as ISO strings, or undefined when git has no history for the page. */
export function pageDates(route) {
  if (!cache.has(route)) {
    let dates;
    try {
      const files = sourceFiles(route);
      const log = files.length
        ? execFileSync('git', ['log', '--format=%cI', '--', ...files.map((f) => `:(literal)${f}`)], { encoding: 'utf8' }).trim()
        : '';
      if (log) {
        const list = log.split('\n');
        dates = { published: list.at(-1), modified: list[0] };
      }
    } catch {
      dates = undefined; // No git (a source download): leave the dates out rather than guess.
    }
    cache.set(route, dates);
  }
  return cache.get(route);
}

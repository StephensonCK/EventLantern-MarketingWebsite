// Tells IndexNow (Bing and others) which pages changed in this deploy. Run by deploy.yml.
// Usage: node scripts/indexnow.mjs <previous commit sha>. With no sha, every page is sent.
// The key is public by design: IndexNow checks it against /<key>.txt on the site.
import { execFileSync } from 'node:child_process';

const host = 'eventlantern.com';
const key = '8c2ff96bca6976b0f1d893719fbf3551';
const before = process.argv[2];

let since = process.env.SINCE_HOURS ? Date.now() - Number(process.env.SINCE_HOURS) * 3600000 : 0;
if (before && !/^0+$/.test(before)) {
  since = Date.parse(execFileSync('git', ['show', '-s', '--format=%cI', before], { encoding: 'utf8' }).trim());
}

const sitemap = await (await fetch(`https://${host}/sitemap-0.xml`, { cache: 'no-store' })).text();
const urlList = [...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)]
  .map(([, entry]) => ({ url: entry.match(/<loc>([^<]+)</)[1], modified: entry.match(/<lastmod>([^<]+)</)?.[1] }))
  .filter(({ modified }) => !since || (modified && Date.parse(modified) > since))
  .map(({ url }) => url);

if (urlList.length === 0) {
  console.log('No pages changed; nothing to send.');
} else if (process.env.DRY_RUN) {
  console.log(urlList.join('\n'));
} else {
  const response = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host, key, keyLocation: `https://${host}/${key}.txt`, urlList }),
  });
  console.log(`IndexNow: ${response.status} for ${urlList.length} URL(s)`);
  if (!response.ok) process.exit(1);
}

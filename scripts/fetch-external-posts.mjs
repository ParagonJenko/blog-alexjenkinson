// Fetches posts Alex wrote on other sites (ideaSquared) at build time, so the
// personal site can list them and link out without duplicating the content.
//
// Source: a JSON Feed 1.1 (https://www.jsonfeed.org/version/1.1/) if the site
// publishes one. Otherwise the site's sitemap.xml is used to find /blog/<slug>/
// pages, and each page's <meta name="author">, og:title, og:description and
// first <time datetime> are read.
// Output: src/data/external-posts.json
//
// If the fetch fails, the previously saved file is kept, so a build never
// breaks because another site is down.

import { readFile, writeFile } from 'node:fs/promises';

const OUT = new URL('../src/data/external-posts.json', import.meta.url);
const AUTHOR = 'Alex Jenkinson';

const sources = [
	{
		name: 'ideaSquared',
		feed: process.env.IDEASQUARED_FEED_URL || 'https://ideasquared.co.uk/blog/feed.json',
		sitemap: process.env.IDEASQUARED_SITEMAP_URL || 'https://ideasquared.co.uk/sitemap.xml',
		postPath: /\/blog\/[^/]+\/$/,
		titleSuffix: / · ideaSquared$/,
	},
];

const byAuthor = (item, feed) => {
	const authors = item.authors || feed.authors || [];
	return authors.some((a) => (a.name || '').trim().toLowerCase() === AUTHOR.toLowerCase());
};

const isAlex = (name) => (name || '').trim().toLowerCase().startsWith(AUTHOR.toLowerCase());

const get = async (url, type) => {
	const res = await fetch(url, { signal: AbortSignal.timeout(10_000) });
	if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
	return type === 'json' ? res.json() : res.text();
};

const decode = (s) =>
	s
		.replace(/&middot;/g, '·')
		.replace(/&amp;/g, '&')
		.replace(/&quot;/g, '"')
		.replace(/&#39;|&rsquo;|&lsquo;/g, '’')
		.replace(/&ldquo;|&rdquo;/g, '"')
		.replace(/&ndash;/g, '–')
		.replace(/&mdash;/g, '—')
		.replace(/&nbsp;/g, ' ')
		.replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)));

const meta = (html, attr, name) => {
	const re = new RegExp(`<meta[^>]+${attr}="${name}"[^>]*content="([^"]*)"`, 'i');
	const re2 = new RegExp(`<meta[^>]+content="([^"]*)"[^>]*${attr}="${name}"`, 'i');
	const m = html.match(re) || html.match(re2);
	return m ? decode(m[1]).trim() : '';
};

const fromFeed = async (src) => {
	const feed = await get(src.feed, 'json');
	return (feed.items || [])
		.filter((i) => byAuthor(i, feed))
		.filter((i) => i.url && i.title && i.date_published)
		.map((i) => ({
			source: src.name,
			url: i.url,
			title: i.title,
			summary: i.summary || '',
			date: i.date_published.slice(0, 10),
			tags: [src.name.toLowerCase(), ...(i.tags || []).map((t) => String(t).toLowerCase())],
		}));
};

const fromSitemap = async (src) => {
	const xml = await get(src.sitemap);
	const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)]
		.map((m) => m[1].trim())
		.filter((u) => src.postPath.test(new URL(u).pathname));
	const out = [];
	for (const url of urls) {
		const html = await get(url);
		if (!isAlex(meta(html, 'name', 'author'))) continue;
		const date = (html.match(/<time[^>]+datetime="(\d{4}-\d{2}-\d{2})/) || [])[1];
		const title = meta(html, 'property', 'og:title').replace(src.titleSuffix, '');
		if (!date || !title) continue;
		out.push({
			source: src.name,
			url: meta(html, 'property', 'og:url') || url,
			title,
			summary: meta(html, 'property', 'og:description'),
			date,
			tags: [src.name.toLowerCase()],
		});
	}
	return out;
};

const results = [];
let anyFailed = false;

for (const src of sources) {
	let items;
	try {
		items = await fromFeed(src);
		console.log(`[external-posts] ${src.name}: feed has ${items.length} post(s) by ${AUTHOR}`);
	} catch (feedErr) {
		try {
			items = await fromSitemap(src);
			console.log(
				`[external-posts] ${src.name}: no feed (${feedErr.message}); found ${items.length} post(s) by ${AUTHOR} via sitemap`
			);
		} catch (err) {
			anyFailed = true;
			console.warn(`[external-posts] ${src.name}: could not fetch posts (${err.message})`);
			continue;
		}
	}
	results.push(...items);
}

if (anyFailed && results.length === 0) {
	try {
		await readFile(OUT);
		console.warn('[external-posts] keeping the previously saved list');
		process.exit(0);
	} catch {
		/* no saved file yet: write an empty list below */
	}
}

results.sort((a, b) => b.date.localeCompare(a.date));
await writeFile(OUT, JSON.stringify(results, null, '\t') + '\n');

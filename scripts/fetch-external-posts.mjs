// Fetches posts Alex wrote on other sites (ideaSquared) at build time, so the
// personal site can list them and link out without duplicating the content.
//
// Source: a JSON Feed 1.1 (https://www.jsonfeed.org/version/1.1/).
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
	},
];

const byAuthor = (item, feed) => {
	const authors = item.authors || feed.authors || [];
	return authors.some((a) => (a.name || '').trim().toLowerCase() === AUTHOR.toLowerCase());
};

const results = [];
let anyFailed = false;

for (const src of sources) {
	try {
		const res = await fetch(src.feed, { signal: AbortSignal.timeout(10_000) });
		if (!res.ok) throw new Error(`HTTP ${res.status}`);
		const feed = await res.json();
		const items = (feed.items || []).filter((i) => byAuthor(i, feed));
		for (const i of items) {
			if (!i.url || !i.title || !i.date_published) continue;
			results.push({
				source: src.name,
				url: i.url,
				title: i.title,
				summary: i.summary || '',
				date: i.date_published.slice(0, 10),
				tags: (i.tags || []).map((t) => String(t).toLowerCase()),
			});
		}
		console.log(`[external-posts] ${src.name}: ${items.length} post(s) by ${AUTHOR}`);
	} catch (err) {
		anyFailed = true;
		console.warn(`[external-posts] ${src.name}: could not fetch ${src.feed} (${err.message})`);
	}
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

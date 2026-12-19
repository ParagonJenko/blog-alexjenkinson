import externalData from '../data/external-posts.json';
import { parseFrontmatter } from './markdown';

export interface Post {
	slug: string;
	title: string;
	date: string;
	tags: string[];
	series?: string;
	series_order?: number;
	summary?: string;
	content: string;
	// Set when the post lives on another site; the list links out to it.
	external?: { url: string; source: string };
}

export interface Project {
	slug: string;
	title: string;
	description: string;
	date: string;
	tech: string[];
	repository?: string;
	live?: string;
	link?: string;
	status: string;
	blog_posts: string[];
	content: string;
}

const slugFromPath = (path: string) =>
	path
		.split('/')
		.pop()!
		.replace(/\.mdx?$/, '')
		.toLowerCase();

// Frontmatter in project files uses YAML lists for `tech`; the simple parser
// only handles inline arrays, so pull dash-lists out here.
const yamlList = (raw: string, key: string): string[] => {
	const match = raw.match(new RegExp(`^${key}:\\s*\\n((?:\\s+-.*\\n?)+)`, 'm'));
	if (!match) return [];
	return match[1]
		.split('\n')
		.map((l) => l.replace(/^\s*-\s*/, '').trim())
		.filter(Boolean);
};

const blogFiles = import.meta.glob('/src/content/blog/**/*.{md,mdx}', {
	query: '?raw',
	import: 'default',
	eager: true,
}) as Record<string, string>;

const projectFiles = import.meta.glob('/src/content/projects/**/*.md', {
	query: '?raw',
	import: 'default',
	eager: true,
}) as Record<string, string>;

export const posts: Post[] = Object.entries(blogFiles)
	.map(([path, raw]) => {
		const { frontmatter: fm, content } = parseFrontmatter(raw, {
			arrayFields: ['tags'],
			numberFields: ['series_order'],
			booleanFields: ['draft'],
		});
		return {
			slug: slugFromPath(path),
			title: fm.title || slugFromPath(path),
			date: fm.date || '',
			tags: fm.tags || [],
			series: fm.series,
			series_order: fm.series_order,
			summary: fm.summary,
			content: content.replace(/^#\s.*\n/, ''), // drop duplicate H1
			draft: fm.draft === true,
		};
	})
	.filter((p) => !p.draft)
	.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

// Posts Alex wrote elsewhere, fetched at build time by
// scripts/fetch-external-posts.mjs. Only metadata is stored here.
const externalPosts: Post[] = (
	externalData as {
		source: string;
		url: string;
		title: string;
		summary: string;
		date: string;
		tags: string[];
	}[]
).map((e) => ({
	slug: `${e.source}:${e.url}`,
	title: e.title,
	date: e.date,
	tags: e.tags,
	summary: e.summary,
	content: '',
	external: { url: e.url, source: e.source },
}));

// Everything for lists: local posts plus external ones, newest first.
export const allPosts: Post[] = [...posts, ...externalPosts].sort(
	(a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
);

export const projects: Project[] = Object.entries(projectFiles)
	.map(([path, raw]) => {
		const { frontmatter: fm, content } = parseFrontmatter(raw, {
			arrayFields: ['blog_posts'],
		});
		return {
			slug: slugFromPath(path).replace(/-project$/, ''),
			title: fm.title || slugFromPath(path),
			description: fm.description || '',
			date: fm.date || '',
			tech: yamlList(raw, 'tech'),
			repository: fm.repository,
			live: fm.live,
			link: fm.link,
			status: fm.status || 'Active',
			blog_posts: fm.blog_posts || [],
			content: content.replace(/^#\s.*\n/, ''),
		};
	})
	.sort((a, b) => {
		// Active first, finished projects (stopped or deprecated) last, newest first within each group.
		const rank = (s: string) => (s === 'Active' ? 0 : /^(stopped|deprecated)$/i.test(s) ? 2 : 1);
		if (rank(a.status) !== rank(b.status)) return rank(a.status) - rank(b.status);
		return new Date(b.date).getTime() - new Date(a.date).getTime();
	});

export const formatDate = (d: string) =>
	d
		? new Date(d).toLocaleDateString('en-GB', {
				day: 'numeric',
				month: 'short',
				year: 'numeric',
		  })
		: '';

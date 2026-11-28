import { useMemo, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { Link, useParams } from 'react-router-dom';
import remarkGfm from 'remark-gfm';
import PostList from '../components/PostList';
import { allPosts, formatDate, posts } from '../utils/content';
import NotFound from './NotFound';

const topics: { label: string; match: (tags: string[]) => boolean }[] = [
	{ label: 'All', match: () => true },
	{
		label: 'Engineering',
		match: (t) =>
			t.some((x) =>
				['react', 'typescript', 'nodejs', 'postgresql', 'javascript', 'backend', 'web', 'side projects', 'bigmoji', 'testing', 'scraping'].includes(x)
			),
	},
	{
		label: 'On ideaSquared',
		match: (t) => t.includes('ideasquared'),
	},
	{
		label: 'Homelab',
		match: (t) => t.includes('homelab'),
	},
	{
		label: 'Neurodiversity',
		match: (t) => t.some((x) => ['audhd', 'adhd', 'autism', 'neurodiversity'].includes(x)),
	},
	{
		label: 'Gaming and creating',
		match: (t) => t.some((x) => ['tarkov', 'video games', 'content creation', 'youtube'].includes(x)),
	},
];

export const WritingIndex = () => {
	const [topic, setTopic] = useState('All');
	const filtered = useMemo(() => {
		const t = topics.find((x) => x.label === topic)!;
		return allPosts.filter((p) => t.match(p.tags));
	}, [topic]);

	return (
		<>
			<header className='page-head'>
				<div className='wrap'>
					<p className='eyebrow'>Writing</p>
					<h1 className='display'>
						Notes from the <em>build.</em>
					</h1>
					<p className='lede'>
						Write-ups of the projects I build, the decisions behind them, and
						what it's like being an AuDHD developer.
					</p>
				</div>
			</header>
			<div className='page-body'>
				<div className='wrap'>
					<div className='filters' role='group' aria-label='Filter by topic'>
						{topics.map((t) => (
							<button
								key={t.label}
								className='filter'
								aria-pressed={topic === t.label}
								onClick={() => setTopic(t.label)}
							>
								{t.label}
							</button>
						))}
					</div>
					<PostList items={filtered} />
				</div>
			</div>
		</>
	);
};

export const WritingPost = () => {
	const { slug } = useParams();
	const post = posts.find((p) => p.slug === slug);
	if (!post) return <NotFound />;

	const series = post.series
		? posts
				.filter((p) => p.series === post.series)
				.sort((a, b) => (a.series_order || 0) - (b.series_order || 0))
		: [];

	return (
		<article className='wrap'>
			<div className='article'>
				<header className='article-head'>
					<Link className='back' to='/writing'>
						← All writing
					</Link>
					<h1 className='display'>{post.title}</h1>
					<p className='eyebrow'>
						<time dateTime={post.date}>{formatDate(post.date)}</time>
						{post.series && ` · ${post.series}, part ${post.series_order}`}
					</p>
				</header>
				{series.length > 1 && (
					<nav className='series-box' aria-label='Series'>
						<p className='eyebrow'>Series: {post.series}</p>
						<ol>
							{series.map((p) => (
								<li key={p.slug}>
									{p.slug === post.slug ? (
										<strong>{p.title}</strong>
									) : (
										<Link to={`/writing/${p.slug}`}>{p.title}</Link>
									)}
								</li>
							))}
						</ol>
					</nav>
				)}
				<div className='prose'>
					<ReactMarkdown
						remarkPlugins={[remarkGfm]}
						urlTransform={(url) => url.replace(/^\/blog\/(?:[^/]+\/)*([^/]+)$/, '/writing/$1')}
					>
						{post.content}
					</ReactMarkdown>
				</div>
			</div>
		</article>
	);
};

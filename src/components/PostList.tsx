import type { ReactNode } from 'react';
import { FiArrowRight, FiArrowUpRight } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { formatDate, type Post } from '../utils/content';

const Row = ({ p }: { p: Post }) => {
	const inner: ReactNode = (
		<>
			<time className='post-date' dateTime={p.date}>
				{formatDate(p.date)}
			</time>
			<span className='post-title'>
				{p.title}
				{p.summary && <span className='post-summary'>{p.summary}</span>}
				{p.external && (
					<span className='post-source'>On {p.external.source}</span>
				)}
			</span>
			{p.external ? (
				<FiArrowUpRight className='post-arrow' aria-hidden />
			) : (
				<FiArrowRight className='post-arrow' aria-hidden />
			)}
		</>
	);

	return (
		<li className='post-row'>
			{p.external ? (
				<a href={p.external.url} target='_blank' rel='noopener'>
					{inner}
				</a>
			) : (
				<Link to={`/writing/${p.slug}`}>{inner}</Link>
			)}
		</li>
	);
};

const PostList = ({ items }: { items: Post[] }) => (
	<ul className='post-list'>
		{items.map((p) => (
			<Row key={p.slug} p={p} />
		))}
	</ul>
);

export default PostList;

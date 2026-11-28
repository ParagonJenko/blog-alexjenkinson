import { FiArrowRight } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { formatDate, type Post } from '../utils/content';

const PostList = ({ items }: { items: Post[] }) => (
	<ul className='post-list'>
		{items.map((p) => (
			<li key={p.slug} className='post-row'>
				<Link to={`/writing/${p.slug}`}>
					<time className='post-date' dateTime={p.date}>
						{formatDate(p.date)}
					</time>
					<span className='post-title'>
						{p.title}
						{p.summary && <span className='post-summary'>{p.summary}</span>}
					</span>
					<FiArrowRight className='post-arrow' aria-hidden />
				</Link>
			</li>
		))}
	</ul>
);

export default PostList;

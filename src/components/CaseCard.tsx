import { FiArrowUpRight, FiGithub } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import type { CaseStudy } from '../data/profile';

const CaseCard = ({ c, featured }: { c: CaseStudy; featured?: boolean }) => (
	<article className={`case${featured ? ' case-featured' : ''}`}>
		<div>
			<p className='eyebrow'>{c.tag}</p>
			<h3>{c.title}</h3>
			<p className='case-summary'>{c.summary}</p>
			<ul className='chips' aria-label='Tech stack'>
				{c.stack.map((s) => (
					<li key={s} className='chip'>
						{s}
					</li>
				))}
			</ul>
			{(c.live || c.repo || c.slug) && (
				<div className='case-links'>
					{c.live && (
						<a className='btn btn-primary' href={c.live} target='_blank' rel='noopener noreferrer'>
							Visit live <FiArrowUpRight />
						</a>
					)}
					{c.repo && (
						<a className='btn btn-ghost' href={c.repo} target='_blank' rel='noopener noreferrer'>
							<FiGithub /> Code
						</a>
					)}
					{c.slug && (
						<Link className='btn btn-ghost' to={`/work/${c.slug}`}>
							Details
						</Link>
					)}
				</div>
			)}
		</div>
		<div className='case-detail'>
			<div>
				<h4>Problem</h4>
				<p>{c.problem}</p>
			</div>
			<div>
				<h4>What I built</h4>
				<p>{c.built}</p>
			</div>
		</div>
	</article>
);

export default CaseCard;

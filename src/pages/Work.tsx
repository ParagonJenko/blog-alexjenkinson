import ReactMarkdown from 'react-markdown';
import { FiArrowUpRight, FiGithub } from 'react-icons/fi';
import { Link, useParams } from 'react-router-dom';
import remarkGfm from 'remark-gfm';
import CaseCard from '../components/CaseCard';
import PostList from '../components/PostList';
import { caseStudies } from '../data/profile';
import { posts, projects } from '../utils/content';
import NotFound from './NotFound';

const featuredSlugs = new Set(caseStudies.map((c) => c.slug).filter(Boolean));

export const WorkIndex = () => {
	const others = projects.filter((p) => !featuredSlugs.has(p.slug));
	return (
		<>
			<header className='page-head'>
				<div className='wrap'>
					<p className='eyebrow'>Work</p>
					<h1 className='display'>
						Built, shipped, <em>used.</em>
					</h1>
					<p className='lede'>
						Each project started with a real problem: mine, my team's or a
						community's. Here is what I built and why.
					</p>
				</div>
			</header>
			<div className='page-body'>
				<div className='wrap cases'>
					{caseStudies.map((c, i) => (
						<CaseCard key={c.title} c={c} featured={i === 0} />
					))}
				</div>
				{others.length > 0 && (
					<div className='wrap' style={{ marginTop: 72 }}>
						<p className='eyebrow' style={{ marginBottom: 16 }}>
							Everything else I work on
						</p>
						<ul className='post-list'>
							{others.map((p) => (
								<li key={p.slug} className='post-row'>
									<Link to={`/work/${p.slug}`}>
										<span className='post-date'>{p.status}</span>
										<span className='post-title'>
											{p.title}
											<span className='post-summary'>{p.description}</span>
										</span>
										<span className='post-arrow' aria-hidden>
											→
										</span>
									</Link>
								</li>
							))}
						</ul>
					</div>
				)}
			</div>
		</>
	);
};

export const WorkDetail = () => {
	const { slug } = useParams();
	const project = projects.find((p) => p.slug === slug);
	if (!project) return <NotFound />;

	const related = posts.filter((p) => project.blog_posts.includes(p.slug));
	const repo = project.repository || project.link;

	return (
		<article className='wrap'>
			<div className='article'>
				<header className='article-head'>
					<Link className='back' to='/work'>
						← All work
					</Link>
					<h1 className='display'>{project.title}</h1>
					<p className='lede'>{project.description}</p>
					<ul className='chips'>
						<li className='chip'>{project.status}</li>
						{project.tech.map((t) => (
							<li className='chip' key={t}>
								{t}
							</li>
						))}
					</ul>
					<div className='case-links'>
						{project.live && (
							<a className='btn btn-primary' href={project.live} target='_blank' rel='noopener noreferrer'>
								Visit live <FiArrowUpRight />
							</a>
						)}
						{repo && (
							<a className='btn btn-ghost' href={repo} target='_blank' rel='noopener noreferrer'>
								<FiGithub /> Code
							</a>
						)}
					</div>
				</header>
				<div className='prose'>
					<ReactMarkdown remarkPlugins={[remarkGfm]}>{project.content}</ReactMarkdown>
					{related.length > 0 && (
						<>
							<h2>Writing about this project</h2>
							<PostList items={related} />
						</>
					)}
				</div>
			</div>
		</article>
	);
};

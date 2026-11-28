import { FiArrowRight, FiDownload, FiGithub, FiLinkedin } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import CaseCard from '../components/CaseCard';
import PostList from '../components/PostList';
import {
	caseStudies,
	education,
	experience,
	facts,
	pillars,
	profile,
} from '../data/profile';
import { allPosts } from '../utils/content';

const workingStyle = [
	{
		title: 'Direct, literal, no subtext',
		body: 'I say what I mean. In code review and incident work that saves everyone time.',
	},
	{
		title: 'Written first',
		body: 'I do my best thinking in docs, issues and PR comments. Decisions get written down.',
	},
	{
		title: 'Pattern spotting',
		body: 'I notice the edge case, the inconsistent rule, the step everyone skips.',
	},
	{
		title: 'Deep focus',
		body: 'Give me a hard, well-defined problem and I will not stop pulling the thread.',
	},
];

const Home = () => (
	<>
		<section className='hero'>
			<div className='wrap'>
				<p className='hero-status eyebrow fade-up'>
					<span className='dot' aria-hidden />
					QA Analyst at Monzo · Software engineer
				</p>
				<h1 className='display fade-up d1'>
					I find where things break. Then I <em>build the fix.</em>
				</h1>
				<p className='lede fade-up d2'>
					I'm Alex. At Monzo I find where processes fail, using data, and I
					ship <strong>production frontend code</strong> into the tools
					operations teams use every day. I want to bring both to an
					engineering team that cares about getting things right.
				</p>
				<div className='hero-ctas fade-up d3'>
					<Link className='btn btn-primary' to='/work'>
						See my work <FiArrowRight />
					</Link>
					<a className='btn btn-ghost' href={profile.cv} download>
						<FiDownload /> Download CV
					</a>
				</div>

				<dl className='facts'>
					{facts.map((f) => (
						<div className='fact' key={f.label}>
							<dt className='fact-value'>{f.value}</dt>
							<dd className='fact-label'>{f.label}</dd>
						</div>
					))}
				</dl>
			</div>
		</section>

		<section className='section' aria-labelledby='bring'>
			<div className='wrap'>
				<div className='section-head'>
					<p className='eyebrow'>What I bring</p>
					<h2 id='bring' className='section-title'>
						Engineer with an operator's eye for risk.
					</h2>
				</div>
				<div className='pillars'>
					{pillars.map((p) => (
						<div className='pillar' key={p.title}>
							<span className='eyebrow'>{p.kicker}</span>
							<h3>{p.title}</h3>
							<p>{p.body}</p>
						</div>
					))}
				</div>
			</div>
		</section>

		<section className='section' aria-labelledby='work'>
			<div className='wrap'>
				<div className='section-head section-head-row'>
					<div>
						<p className='eyebrow'>Selected work</p>
						<h2 id='work' className='section-title' style={{ marginTop: 16 }}>
							Things I've built and shipped.
						</h2>
					</div>
					<Link className='text-link' to='/work'>
						All projects
					</Link>
				</div>
				<div className='cases'>
					{caseStudies.map((c, i) => (
						<CaseCard key={c.title} c={c} featured={i === 0} />
					))}
				</div>
			</div>
		</section>

		<section className='section' aria-labelledby='experience'>
			<div className='wrap'>
				<div className='section-head section-head-row'>
					<div>
						<p className='eyebrow'>Experience</p>
						<h2 id='experience' className='section-title' style={{ marginTop: 16 }}>
							From customer service to production code, all at Monzo.
						</h2>
					</div>
					<a className='text-link' href={profile.cv} target='_blank' rel='noopener noreferrer'>
						Full CV
					</a>
				</div>
				<ol className='timeline'>
					{experience.map((r) => (
						<li className='role' key={r.title + r.period}>
							<span className='role-period'>{r.period}</span>
							<div>
								<h3>
									{r.title} <span>· {r.org}</span>
								</h3>
								<ul>
									{r.points.map((pt) => (
										<li key={pt}>{pt}</li>
									))}
								</ul>
							</div>
						</li>
					))}
					<li className='role'>
						<span className='role-period'>{education.period}</span>
						<div>
							<h3>
								{education.title} <span>· {education.org}</span>
							</h3>
						</div>
					</li>
				</ol>
			</div>
		</section>

		<section className='section' aria-labelledby='working'>
			<div className='wrap split'>
				<div>
					<p className='eyebrow'>Working with me</p>
					<h2 id='working' className='section-title' style={{ margin: '16px 0 24px' }}>
						Autistic and ADHD. It's part of how I work well.
					</h2>
					<p className='muted'>
						I'm open about being AuDHD because it explains my strengths and
						tells you how to get the best from me. I've written down what
						helps, including the interview adjustments I ask for.
					</p>
					<p style={{ marginTop: 24 }}>
						<Link className='text-link' to='/about#working-style'>
							How to work with me
						</Link>
					</p>
				</div>
				<ul className='checklist'>
					{workingStyle.map((w) => (
						<li key={w.title}>
							<div>
								<strong>{w.title}</strong>
								<span>{w.body}</span>
							</div>
						</li>
					))}
				</ul>
			</div>
		</section>

		<section className='section' aria-labelledby='writing'>
			<div className='wrap'>
				<div className='section-head section-head-row'>
					<div>
						<p className='eyebrow'>Writing</p>
						<h2 id='writing' className='section-title' style={{ marginTop: 16 }}>
							How I think, in long form.
						</h2>
					</div>
					<Link className='text-link' to='/writing'>
						All posts
					</Link>
				</div>
				<PostList items={allPosts.slice(0, 4)} />
			</div>
		</section>

		<section className='contact' id='contact' aria-labelledby='contact-h'>
			<div className='wrap'>
				<p className='eyebrow'>Contact</p>
				<h2 id='contact-h' className='display' style={{ marginTop: 16 }}>
					Let's <em>talk.</em>
				</h2>
				<p className='lede'>
					Hiring for an engineering role, or want a second pair of eyes on a
					process? Email is best. I reply in writing.
				</p>
				<a className='contact-email' href={`mailto:${profile.email}`}>
					{profile.email}
				</a>
				<div className='contact-links'>
					<a className='btn btn-ghost' href={profile.links.linkedin} target='_blank' rel='noopener noreferrer'>
						<FiLinkedin /> LinkedIn
					</a>
					<a className='btn btn-ghost' href={profile.links.github} target='_blank' rel='noopener noreferrer'>
						<FiGithub /> GitHub
					</a>
					<a className='btn btn-ghost' href={profile.cv} download>
						<FiDownload /> CV
					</a>
				</div>
			</div>
		</section>
	</>
);

export default Home;

import { FiDownload, FiExternalLink } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { profile } from '../data/profile';

const communication = [
	'Be direct and clear. I take things literally, so implied meaning can get lost.',
	'Put complex topics in writing so I can process them properly.',
	'Give me time to think before I respond, especially in meetings.',
	'Clear expectations and structure help me do my best work.',
	'I may need short breaks during long social sessions to recharge.',
];

const interview = [
	'Questions in advance and in writing.',
	'Direct questions, with prompts and follow-ups as standard.',
	'Competency-based questions about real experience, not hypotheticals.',
	'Split multi-part questions into single questions.',
	'Written instructions for technical tasks, especially under time pressure.',
	'Text-based communication outside the interview itself.',
	'A conversational format where possible.',
];

const About = () => (
	<>
		<header className='page-head'>
			<div className='wrap'>
				<p className='eyebrow'>About</p>
				<h1 className='display'>
					Hi, I'm Alex. Most people call me <em>Jenko.</em>
				</h1>
				<p className='lede'>
					I learn by doing and I need to know <strong>why</strong>. That
					combination took me from customer service at Monzo, through card
					disputes and quality assurance, to shipping production code I wasn't hired to
					write.
				</p>
			</div>
		</header>

		<div className='page-body'>
			<div className='wrap'>
				<section className='about-block about-grid'>
					<h2>The short version</h2>
					<div className='about-text'>
						<p>
							I studied Computer Science with Software Engineering at the
							University of Hull. I joined Monzo in 2022 and have worked my way
							through customer service, card payment disputes with Mastercard,
							and into Quality. I'm now a QA Analyst: I build the sampling,
							data and reporting that make sure the riskiest customer cases get
							checked.
						</p>
						<p className='muted'>
							Alongside that I build. Adopt Don't Shop is a full-stack platform
							for UK animal rescues. BigMoji is a tool my colleagues use in
							Slack. At work I ship production features into Monzo's internal
							tools and was recognised at All Hands for it.
						</p>
						<p className='muted'>
							Before Monzo I edited 50+ videos for content creators and ran
							sound and lighting for university events. I've been making things
							on the internet since my first Minecraft YouTube channel.
						</p>
						<p style={{ marginTop: 24 }}>
							<Link className='text-link' to='/work'>
								See what I've built
							</Link>
						</p>
					</div>
				</section>

				<section className='about-block about-grid' id='working-style'>
					<div>
						<h2>Working with me</h2>
						<p className='eyebrow' style={{ marginTop: 12 }}>
							AuDHD: autistic and ADHD
						</p>
					</div>
					<div className='about-text'>
						<p>
							I was diagnosed after COVID, following a period of burnout. It
							finally explained how I work: intense focus on problems that
							interest me, spotting patterns other people miss, and a direct
							communication style.
						</p>
						<p className='muted'>
							It also means some environments cost me more than others. Here is
							what helps.
						</p>
						<ul className='checklist' style={{ marginTop: 24 }}>
							{communication.map((c) => (
								<li key={c}>
									<span style={{ color: 'var(--ink)', fontSize: '1rem' }}>{c}</span>
								</li>
							))}
						</ul>
						<p style={{ marginTop: 24 }}>
							<Link className='text-link' to='/writing/being-audhddev'>
								Read: Being an AuDHD developer
							</Link>
						</p>
					</div>
				</section>

				<section className='about-block about-grid' id='interviews'>
					<div>
						<h2>Interviewing me</h2>
						<p className='eyebrow' style={{ marginTop: 12 }}>
							Reasonable adjustments
						</p>
					</div>
					<div className='about-text'>
						<p className='muted'>
							If you are hiring, these adjustments let you see what I can
							actually do. Thank you for making them.
						</p>
						<ul className='checklist' style={{ marginTop: 24 }}>
							{interview.map((c) => (
								<li key={c}>
									<span style={{ color: 'var(--ink)', fontSize: '1rem' }}>{c}</span>
								</li>
							))}
						</ul>
					</div>
				</section>

				<section className='about-block' id='cv'>
					<div className='section-head-row'>
						<h2 className='section-title'>CV</h2>
						<div className='case-links' style={{ marginTop: 0 }}>
							<a className='btn btn-primary' href={profile.cv} download>
								<FiDownload /> Download
							</a>
							<a className='btn btn-ghost' href={profile.cv} target='_blank' rel='noopener noreferrer'>
								Open <FiExternalLink />
							</a>
						</div>
					</div>
					<iframe className='cv-frame' src={profile.cv} title='Alex Jenkinson CV' />
				</section>
			</div>
		</div>
	</>
);

export default About;

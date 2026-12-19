import { useEffect, type ReactNode } from 'react';
import { FiArrowRight, FiMail, FiMessageSquare } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { profile } from '../data/profile';

// A pitch deck, but the product is a date with me.
// Every claim is true: most come from the rest of this site, the rest from me.
// The jokes are the only thing made up.

const traction = [
	{ value: '3', label: 'Cats. They were here first and they hold a veto.' },
	{ value: '17', label: 'Tattoos. I do not fear commitment.' },
	{ value: '2022', label: 'At the same company since. Low churn.' },
	{ value: '50+', label: "Videos edited for other people's channels. I make others look good." },
	{ value: '11', label: 'People I have taught SQL. I am patient.' },
	{ value: '3', label: 'Games in development at my games label. Player two wanted.' },
	{ value: '0', label: 'Subtext. There is nothing to decode.' },
];

const features = [
	{
		title: 'I say what I mean',
		body: 'And I mean what I say. If I tell you I am fine, I am fine. If I tell you I like you, that is also literal.',
	},
	{
		title: 'Excellent in writing',
		body: 'I do my best thinking in text. You will get replies, in full sentences, with the question actually answered.',
	},
	{
		title: 'Dispute resolution',
		body: 'I spent years running card disputes with Mastercard. I know how an argument gets resolved, and when it is my fault I refund.',
	},
	{
		title: 'Pattern spotting',
		body: 'I notice the edge case, the inconsistent rule and the step everyone skips. I will remember the thing you mentioned once.',
	},
	{
		title: 'Vetted by three cats',
		body: 'I live with three of them and I built a whole platform to get rescue pets into homes. Read into that whatever you like.',
	},
	{
		title: 'Film night is sorted',
		body: 'My favourite films are The Lord of the Rings. That is one date or three, depending on how it goes.',
	},
	{
		title: 'Curated collections',
		body: 'A Lego shelf and a collection of themed rubber ducks. Developers debug by explaining the problem to a duck. I have options.',
	},
	{
		title: 'Indoor by default',
		body: 'I spend most of my time inside working on things. You will always know where I am, and nights in are the core product.',
	},
	{
		title: 'Founder energy',
		body: 'I run ideaSquared, a small UK venture studio, alongside my day job. Every idea gets go and stop numbers before I build it. I will hold this date to the same standard.',
	},
	{
		title: 'Co-op by design',
		body: 'My games label, Wellyboot Games, is making Muck In: a co-op farming game for up to four players. I can offer you a farm. It is virtual, and there is mucking out.',
	},
	{
		title: 'The lights work',
		body: 'My home is automated and the config lives in git. If anything breaks, I can rebuild the house from a repo.',
	},
];

const landscape = [
	{ row: 'Means what is said', me: 'Yes', apps: "It's complicated", ex: 'No' },
	{ row: 'Replies in full sentences', me: 'Yes', apps: '"hey"', ex: 'Seen 21:04' },
	{ row: 'Documented disaster recovery plan', me: 'Yes', apps: 'No', ex: 'Was the disaster' },
	{ row: 'Built a platform for rescue animals', me: 'Yes', apps: 'No', ex: 'No' },
	{ row: 'Runs a venture studio', me: 'Yes, in the open', apps: 'No', ex: 'Ran off' },
	{ row: 'Makes co-op games', me: 'Muck In, up to 4 players', apps: 'No', ex: 'Single-player only' },
	{ row: 'Cats', me: '3', apps: 'One, borrowed for the photo', ex: 'Allergic' },
	{ row: 'Themed rubber ducks', me: 'A collection', apps: 'No', ex: 'No' },
	{ row: 'Will explain Proxmox unprompted', me: 'Yes (sorry)', apps: 'No', ex: 'No' },
];

const risks = [
	{
		title: 'Hyperfocus is not voluntary',
		body: 'It arrives for the interesting thing, sometimes at the expense of the important thing. I can lose four hours to a problem that deserved forty minutes.',
	},
	{
		title: 'Hints get lost in transit',
		body: 'I take things literally. Implied meaning does not arrive. Please use words. I will be grateful, not offended.',
	},
	{
		title: 'Scheduled downtime',
		body: 'I may need a short break during a long social session to recharge. It is maintenance, not a verdict on you.',
	},
	{
		title: 'Direct can land as blunt',
		body: 'I am working on tone. I am not working on becoming someone else.',
	},
	{
		title: 'The cats outrank you',
		body: 'There are three and they were here first. If you are allergic, this is not the round for you.',
	},
	{
		title: 'Some evenings are booked',
		body: 'ideaSquared runs on 6 to 16 hours a week alongside a full-time job. I plan around it, and I will plan around you.',
	},
	{
		title: 'There is a homelab',
		body: 'It has monitoring. I once filled a disk on purpose to see what would happen. You will hear about it.',
	},
];

const adjustments = [
	'A plan in advance and in writing: where, when, roughly how long.',
	'Somewhere quiet enough to hear each other.',
	'Direct questions. One at a time is ideal.',
	'Real conversation over small talk. Ask me why, about anything.',
	'Text is the best way to reach me before and after.',
];

const dataRoom = [
	{ to: '/about', label: 'About me', note: 'The non-joke version' },
	{ to: '/writing/being-audhddev', label: 'Being an AuDHD developer', note: 'How my brain works' },
	{ to: '/writing/building-a-property-finder', label: 'The property finder', note: 'Evidence for slide 2' },
	{ to: '/work', label: 'Things I have built', note: 'Proof of follow-through' },
	{ href: 'https://ideasquared.co.uk/', label: 'ideaSquared', note: 'My venture studio' },
	{ href: 'https://wellybootgames.com/games/muck-in/', label: 'Muck In', note: 'Our first date could be a playtest' },
];

// Only shown on this page, not on the hiring parts of the site.
const phone = { display: '07591 536353', e164: '+447591536353' };

const TOTAL = 10;

const Slide = ({
	n,
	kicker,
	title,
	dark,
	children,
}: {
	n: number;
	kicker: string;
	title: ReactNode;
	dark?: boolean;
	children?: ReactNode;
}) => {
	const id = `dm-slide-${n}`;
	const Heading = n === 1 ? 'h1' : 'h2';
	return (
		<section className={`dm-slide${dark ? ' dm-slide-dark' : ''}`} aria-labelledby={id}>
			<p className='eyebrow'>{kicker}</p>
			<Heading id={id} className='display dm-title'>
				{title}
			</Heading>
			<div className='dm-body'>{children}</div>
			<p className='dm-foot' aria-hidden>
				<span>Alex Jenkinson · Date me</span>
				<span>
					{String(n).padStart(2, '0')} / {TOTAL}
				</span>
			</p>
		</section>
	);
};

const DateMe = () => {
	useEffect(() => {
		const previous = document.title;
		document.title = 'Date me: an investor deck · Alex Jenkinson';
		return () => {
			document.title = previous;
		};
	}, []);

	return (
		<div className='wrap dm-deck'>
			<Slide
				n={1}
				dark
				kicker='Investor deck · Strictly confidential · Please forward widely'
				title={
					<>
						Alex Jenkinson: a pre-seed <em>dating opportunity.</em>
					</>
				}
			>
				<p className='lede'>
					Ten slides. All of it true. Seeking a lead investor for a first
					date, with an option on a second.
				</p>
			</Slide>

			<Slide
				n={2}
				kicker='The problem'
				title={
					<>
						Dating apps filter on <em>the wrong things.</em>
					</>
				}
			>
				<p className='lede'>
					You can filter on age and distance. The things that matter are
					buried in free text, three prompts down.
				</p>
				<p className='lede'>
					I had this exact problem with property listings, so I{' '}
					<Link className='text-link' to='/writing/building-a-property-finder'>
						built my own scraper
					</Link>
					. Doing that to people is frowned upon. So here is a deck instead.
				</p>
			</Slide>

			<Slide
				n={3}
				kicker='The solution'
				title={
					<>
						One Alex. Most people call me <em>Jenko.</em>
					</>
				}
			>
				<p className='lede'>
					Autistic and ADHD, direct, curious, and unable to leave a broken
					thing alone. By day I find where things go wrong at a bank. By
					night I run{' '}
					<a className='text-link' href='https://ideasquared.co.uk/'>
						ideaSquared
					</a>
					, my small venture studio, and its games label{' '}
					<a className='text-link' href='https://wellybootgames.com/'>
						Wellyboot Games
					</a>
					, supervised by three cats.
				</p>
				<p className='lede'>
					I have been making things on the internet since my first Minecraft
					YouTube channel. This page is the latest one.
				</p>
			</Slide>

			<Slide n={4} kicker='Traction' title='The numbers are real.'>
				<dl className='dm-stats'>
					{traction.map((t) => (
						<div className='dm-stat' key={t.label}>
							<dt className='fact-value'>{t.value}</dt>
							<dd className='fact-label'>{t.label}</dd>
						</div>
					))}
				</dl>
			</Slide>

			<Slide n={5} kicker='Product' title='Key features.'>
				<ul className='dm-grid'>
					{features.map((f) => (
						<li key={f.title}>
							<strong>{f.title}</strong>
							<span>{f.body}</span>
						</li>
					))}
				</ul>
			</Slide>

			<Slide n={6} kicker='Competitive landscape' title='How I compare.'>
				<div className='dm-table-wrap'>
					<table className='dm-table'>
						<thead>
							<tr>
								<td />
								<th scope='col'>Alex</th>
								<th scope='col'>The apps</th>
								<th scope='col'>Your ex</th>
							</tr>
						</thead>
						<tbody>
							{landscape.map((l) => (
								<tr key={l.row}>
									<th scope='row'>{l.row}</th>
									<td className='dm-me'>{l.me}</td>
									<td>{l.apps}</td>
									<td>{l.ex}</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</Slide>

			<Slide
				n={7}
				kicker='Risk factors'
				title={
					<>
						The <em>honest</em> slide.
					</>
				}
			>
				<p className='lede'>
					Most decks hide this one at the back. I think you should read it
					before you email me.
				</p>
				<ul className='dm-grid'>
					{risks.map((r) => (
						<li key={r.title}>
							<strong>{r.title}</strong>
							<span>{r.body}</span>
						</li>
					))}
				</ul>
			</Slide>

			<Slide n={8} kicker='Due diligence' title='The data room is open.'>
				<p className='lede'>
					Most claims in this deck have a source on this site. Please check
					my working. I would. The cats, tattoos, Lego and ducks can be
					inspected in person.
				</p>
				<ul className='dm-links'>
					{dataRoom.map((d) => {
						const inner = (
							<>
								<span className='dm-link-label'>{d.label}</span>
								<span className='dm-link-note'>{d.note}</span>
								<FiArrowRight aria-hidden />
							</>
						);
						return (
							<li key={d.label}>
								{d.to ? <Link to={d.to}>{inner}</Link> : <a href={d.href}>{inner}</a>}
							</li>
						);
					})}
				</ul>
			</Slide>

			<Slide
				n={9}
				kicker='The ask'
				title={
					<>
						One date. <em>Terms below.</em>
					</>
				}
			>
				<p className='lede'>
					No cheque required. I have a list of adjustments I ask for in job
					interviews, and it turns out most of them work for dates too.
				</p>
				<ul className='checklist dm-checklist'>
					{adjustments.map((a) => (
						<li key={a}>
							<span>{a}</span>
						</li>
					))}
				</ul>
			</Slide>

			<Slide
				n={10}
				dark
				kicker='Next steps'
				title={
					<>
						Send a <em>term sheet.</em>
					</>
				}
			>
				<p className='lede'>
					Email or text. Say hello and tell me one thing you could talk about
					for an hour. I reply in writing, obviously.
				</p>
				<a
					className='contact-email'
					href={`mailto:${profile.email}?subject=${encodeURIComponent('Term sheet')}`}
				>
					{profile.email}
				</a>
				<a className='contact-email' href={`sms:${phone.e164}`}>
					{phone.display}
				</a>
				<p className='dm-cta'>
					<a
						className='btn btn-primary'
						href={`mailto:${profile.email}?subject=${encodeURIComponent('Term sheet')}`}
					>
						<FiMail /> Email me
					</a>
					<a className='btn btn-ghost' href={`sms:${phone.e164}`}>
						<FiMessageSquare /> Text me
					</a>
					<Link className='btn btn-ghost' to='/about'>
						Read the serious version
					</Link>
				</p>
			</Slide>
		</div>
	);
};

export default DateMe;

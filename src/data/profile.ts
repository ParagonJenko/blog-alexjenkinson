// Single source of truth for the facts the site says about Alex.
// Everything here comes from the CV (public/CV.pdf) or existing site content.

export const profile = {
	name: 'Alex Jenkinson',
	handle: 'Jenko',
	email: 'me@alexjenkinson.com',
	cv: '/CV.pdf',
	links: {
		github: 'https://github.com/paragonjenko',
		linkedin: 'https://www.linkedin.com/in/alex-jenkinson/',
		twitter: 'https://twitter.com/paragonjenko',
	},
};

export const facts = [
	{ value: '2022', label: 'At Monzo since' },
	{ value: '35k+', label: 'Vulnerable customer work items analysed for QA coverage gaps' },
	{ value: '20+', label: 'Changes merged in a frontend theme migration' },
	{ value: '11', label: 'Analysts I trained in SQL and dbt' },
];

export const pillars = [
	{
		kicker: '01',
		title: 'I think in risk',
		body: 'I found that roughly one in four vulnerable customer work items never entered QA sampling, showed which high-risk queues were missing, and flagged it before a workflow migration. Complaints, vulnerability, disputes: I know where the risk sits.',
	},
	{
		kicker: '02',
		title: 'I ship software',
		body: "Production frontend features in Monzo's internal tools, used by thousands of people a day. I pass code review across engineering teams and was recognised at All Hands for my engineering contributions.",
	},
	{
		kicker: '03',
		title: 'I build the systems around the work',
		body: 'BigQuery sampling logic, Apps Script allocators, Looker reporting and migration plans. Then I teach others to do it: I trained 11 analysts to write their own SQL and dbt.',
	},
];

export interface Role {
	org: string;
	title: string;
	period: string;
	points: string[];
}

export const experience: Role[] = [
	{
		org: 'Monzo',
		title: 'Quality Assurance Analyst',
		period: 'Feb 2025 to present',
		points: [
			"Technical QA liaison for the move from Google Workspace tools to Monzo's internal workflow platform. Helped roll out the Universal QA Scorecard across Operations, with a requirements catalogue, change log and approval process.",
			'Analysed 35,000+ vulnerable customer work items and found roughly one in four had never entered QA sampling. Flagged the underrepresented high-risk queues before a planned migration.',
			'Built BigQuery sampling logic and Apps Script allocators for Core Support, Complaints and others. Built the second-check sampling tool UK Operations QA adopted.',
			'Launched customer impact checks for complaints and vulnerability cases, and rebased headline QA rates in Looker on material failures.',
			'Built a prototype and migration plan to move Customer Outcome Testing off Airtable, working with Security and Data Protection on sensitive data.',
			'Trained 11 analysts in SQL, dbt and data connectors.',
		],
	},
	{
		org: 'Monzo',
		title: 'Frontend contributor, internal tools',
		period: 'Alongside ops roles',
		points: [
			'Shipped production features: image flip (thousands of daily users), waveform graphs for call navigation, customer note improvements, scroll-to-view for search.',
			'Partnered with the Web Tech Lead on the BizOps theme migration, merging 20+ changes. Migrated a renderer from strings to typed money values.',
			'Added a soft block for empty customer notes that reduced QA fails. Fixed timeline components to UTC.',
			'Fixed failing tests to unblock engineers and gave component context during a Disputes incident.',
			'Recognised at All Hands for contributions to engineering.',
		],
	},
	{
		org: 'Monzo',
		title: 'Customer Service, Card Payment Disputes, Quality Assessor',
		period: 'Apr 2022 to Jan 2025',
		points: [
			'Ran the chargeback lifecycle with Mastercard as an escalation point, including risk assessments and exit decisions.',
			'Reviewed end-to-end processes for regulatory compliance as a Quality Assessor.',
		],
	},
	{
		org: 'Earlier',
		title: 'Video editor, sound and light technician, retail',
		period: '2016 to 2022',
		points: [
			'Freelance video editor for content creators. Technical director at Hull University Union events. Customer service at Wilko and McDonald\'s.',
		],
	},
];

export const education = {
	org: 'University of Hull',
	title: 'BSc Computer Science with Software Engineering',
	period: '2018 to 2021',
};

export interface CaseStudy {
	title: string;
	tag: string;
	summary: string;
	problem: string;
	built: string;
	stack: string[];
	live?: string;
	repo?: string;
	slug?: string;
}

export const caseStudies: CaseStudy[] = [
	{
		title: "Adopt Don't Shop",
		tag: 'Full-stack product',
		summary: 'A pet adoption platform connecting UK rescues with adopters.',
		problem:
			'UK rescues run adoption on spreadsheets and Facebook groups. Adopters face a different process at every charity.',
		built:
			'Multi-role platform for adopters, rescues and admins: listings, search, application workflow, real-time messaging, S3 image storage and an admin dashboard.',
		stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Docker'],
		live: 'https://adoptdontshop.app',
		repo: 'https://github.com/ideaSquared/adopt-dont-shop',
		slug: 'adopt-dont-shop',
	},
	{
		title: 'Internal tools at Monzo',
		tag: 'Day job · production frontend',
		summary: "Features shipped into the tools Monzo's operations teams use all day.",
		problem:
			'Ops staff live in internal tools. Small friction, repeated thousands of times a day, costs real time and causes QA fails.',
		built:
			'Image flip (thousands of daily users), call waveform navigation, a soft block on empty notes that cut QA fails, and 20+ merged changes on a theme migration with the Web Tech Lead.',
		stack: ['React', 'TypeScript'],
	},
	{
		title: 'QA coverage and sampling',
		tag: 'Day job · data',
		summary: 'Making sure the riskiest customer cases actually get checked.',
		problem:
			'Roughly one in four vulnerable customer work items had never entered the QA sampling pool.',
		built:
			'Analysed 35,000+ items, showed which high-risk queues were missing, and flagged it before a migration. Built the BigQuery sampling logic, allocators and Looker reporting teams now rely on.',
		stack: ['BigQuery', 'SQL', 'dbt', 'Looker', 'Apps Script'],
	},
	{
		title: 'BigMoji',
		tag: 'Tool people use',
		summary: 'Turns any image into multi-line emoji art for Slack and Discord.',
		problem:
			'Making a "bigmoji" meant slicing images by hand, naming every tile and writing the Slackbot command yourself.',
		built:
			'Upload, crop, pick a grid, get a ZIP of tiles plus ready-to-paste code. Built for my team, now public.',
		stack: ['JavaScript', 'Vite', 'CropperJS', 'JSZip'],
		live: 'https://bigmoji.alexjenkinson.com',
		repo: 'https://github.com/ParagonJenko/slackbot-multiline-emoji-js',
		slug: 'bigmoji',
	},
	{
		title: 'ideaSquared Bot',
		tag: 'Automation',
		summary: 'A typed Discord bot for community management.',
		problem:
			'Off-the-shelf bots did not match our workflow for GitHub webhooks and roles.',
		built:
			'Event-driven TypeScript bot with a scalable command structure, role automation, moderation and logging.',
		stack: ['TypeScript', 'Discord.js', 'Node.js'],
		repo: 'https://github.com/ideaSquared/ideasquared-bot',
		slug: 'ideasquared-bot',
	},
];

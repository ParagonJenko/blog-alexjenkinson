// Single source of truth for the facts the site says about Alex.
// Everything here comes from the CV (public/CV.pdf) or existing site content.

export const profile = {
	name: 'Alex Jenkinson',
	handle: 'Jenko',
	email: 'alexjenkinson@ideasquared.co.uk',
	cv: '/CV.pdf',
	links: {
		github: 'https://github.com/paragonjenko',
		linkedin: 'https://www.linkedin.com/in/alex-jenkinson/',
		twitter: 'https://twitter.com/paragonjenko',
	},
};

export const facts = [
	{ value: '2022', label: 'At Monzo since' },
	{ value: 'BSc', label: 'Computer Science with Software Engineering' },
	{ value: '2', label: 'Live products built and run solo' },
	{ value: 'TS', label: 'React, TypeScript, Node, PostgreSQL' },
];

export const pillars = [
	{
		kicker: '01',
		title: 'I think in risk',
		body: 'Years inside a regulated bank: chargebacks with Mastercard, risk assessments, exit decisions, regulatory compliance reviews. I know what "it works" has to mean when money and customers are involved.',
	},
	{
		kicker: '02',
		title: 'I ship software',
		body: 'Full-stack TypeScript in production. I pitched and led the migration of an internal React app at Monzo, and I build and run my own products outside work.',
	},
	{
		kicker: '03',
		title: 'I fix processes',
		body: 'My job is reviewing journeys end to end and finding where they break. I turn that into dashboards, renamed tasks, migrated workflows and lower handling time.',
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
		title: 'Quality Assessor',
		period: 'Nov 2023 to present',
		points: [
			'Review end-to-end processes and customer journeys for regulatory compliance and robustness.',
			'Led pulse check projects: built dashboards for volume and scheduling, turned data into actions for stakeholders.',
			'Pitched to a senior web engineer, then led the migration of an internal React and TypeScript app, adding a theme provider and replacing deprecated dependencies.',
			'Triage and build quality-of-life features from user feedback in Slack.',
		],
	},
	{
		org: 'Monzo',
		title: 'Card Payment Disputes Expert',
		period: 'Jan 2023 to Oct 2023',
		points: [
			'Ran the chargeback lifecycle with Mastercard and acted as escalation point.',
			'Proposed a task migration that cut handling time and cost.',
			'Diagnosed and resolved a security incident proactively.',
		],
	},
	{
		org: 'Monzo',
		title: 'Card Payment Disputes, Customer Service',
		period: 'Apr 2022 to Jan 2023',
		points: [
			'First chargebacks, risk assessments and exit decisions.',
			'Improved team tooling and coached teammates.',
		],
	},
	{
		org: 'Freelance',
		title: 'Video Editor',
		period: 'Feb 2021 to Apr 2022',
		points: [
			'Edited 50+ long-form videos and brand content for YouTube, TikTok and Twitter.',
		],
	},
	{
		org: 'Hull University Union',
		title: 'Sound and Light Technician',
		period: 'Oct 2019 to May 2021',
		points: [
			'Technical director, lighting operator and sound engineer for multi-venue events.',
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
		title: 'Internal tooling at Monzo',
		tag: 'Day job',
		summary: 'Migrating and modernising an internal React app.',
		problem:
			'An internal web app with deprecated dependencies and no theming. Not my team, not my job title.',
		built:
			'I asked a senior engineer if I could lead the migration. I added a theme provider, replaced deprecated packages and now ship fixes from user feedback.',
		stack: ['React', 'TypeScript'],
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

import { useEffect, useState } from 'react';
import { FiMenu, FiMoon, FiSun, FiX } from 'react-icons/fi';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { profile } from '../data/profile';

type Theme = 'light' | 'dark';
const KEY = 'theme';

const initialTheme = (): Theme => {
	try {
		const saved = localStorage.getItem(KEY);
		if (saved === 'light' || saved === 'dark') return saved;
	} catch {
		/* storage unavailable */
	}
	return window.matchMedia('(prefers-color-scheme: dark)').matches
		? 'dark'
		: 'light';
};

const nav = [
	{ to: '/work', label: 'Work' },
	{ to: '/writing', label: 'Writing' },
	{ to: '/about', label: 'About' },
];

const Layout = () => {
	const [theme, setTheme] = useState<Theme>(initialTheme);
	const [open, setOpen] = useState(false);
	const { pathname, hash } = useLocation();

	useEffect(() => {
		document.documentElement.dataset.theme = theme;
	}, [theme]);

	useEffect(() => {
		setOpen(false);
		if (hash) {
			document.getElementById(hash.slice(1))?.scrollIntoView();
		} else {
			window.scrollTo(0, 0);
		}
	}, [pathname, hash]);

	const toggle = () => {
		const next = theme === 'dark' ? 'light' : 'dark';
		setTheme(next);
		try {
			localStorage.setItem(KEY, next);
		} catch {
			/* storage unavailable */
		}
	};

	return (
		<>
			<a className='skip' href='#main'>
				Skip to content
			</a>
			<header className='nav'>
				<div className='wrap nav-inner'>
					<Link to='/' className='wordmark' aria-label='Alex Jenkinson, home'>
						Alex Jenkinson<span>.</span>
					</Link>
					<ul className={`nav-links${open ? ' open' : ''}`}>
						{nav.map((n) => (
							<li key={n.to}>
								<NavLink to={n.to}>{n.label}</NavLink>
							</li>
						))}
						<li>
							<Link to='/#contact'>Contact</Link>
						</li>
					</ul>
					<div className='nav-actions'>
						<a
							className='btn btn-primary nav-cv'
							href={profile.cv}
							target='_blank'
							rel='noopener noreferrer'
						>
							CV
						</a>
						<button
							className='icon-btn'
							onClick={toggle}
							aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
						>
							{theme === 'dark' ? <FiSun /> : <FiMoon />}
						</button>
						<button
							className='icon-btn menu-btn'
							onClick={() => setOpen((o) => !o)}
							aria-label={open ? 'Close menu' : 'Open menu'}
							aria-expanded={open}
						>
							{open ? <FiX /> : <FiMenu />}
						</button>
					</div>
				</div>
			</header>

			<main id='main'>
				<Outlet />
			</main>

			<footer className='footer'>
				<div className='wrap footer-inner'>
					<span>© {new Date().getFullYear()} Alex Jenkinson. Built by me in React and TypeScript.</span>
					<ul className='footer-links'>
						<li>
							<a href={profile.links.github} target='_blank' rel='noopener noreferrer'>
								GitHub
							</a>
						</li>
						<li>
							<a href={profile.links.linkedin} target='_blank' rel='noopener noreferrer'>
								LinkedIn
							</a>
						</li>
						<li>
							<a href={`mailto:${profile.email}`}>Email</a>
						</li>
					</ul>
				</div>
			</footer>
		</>
	);
};

export default Layout;

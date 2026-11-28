import { Link } from 'react-router-dom';

const NotFound = () => (
	<section className='wrap not-found'>
		<p className='eyebrow'>404</p>
		<h1 className='display' style={{ fontSize: 'clamp(3rem, 8vw, 5rem)', margin: '16px 0 24px' }}>
			Found a <em>broken link.</em>
		</h1>
		<p className='lede'>Finding these is literally my job. This page doesn't exist.</p>
		<p style={{ marginTop: 32 }}>
			<Link className='btn btn-primary' to='/'>
				Go home
			</Link>
		</p>
	</section>
);

export default NotFound;

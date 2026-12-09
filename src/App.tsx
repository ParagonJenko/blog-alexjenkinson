import { BrowserRouter, Navigate, Route, Routes, useParams } from 'react-router-dom';
import Layout from './components/Layout';
import About from './pages/About';
import DateMe from './pages/DateMe';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import { WorkDetail, WorkIndex } from './pages/Work';
import { WritingIndex, WritingPost } from './pages/Writing';

// Old /blog URLs (including /blog/<series>/<slug>) redirect to /writing/<slug>.
const LegacyBlog = () => {
	const params = useParams();
	const slug = params['*']?.split('/').filter(Boolean).pop();
	return <Navigate to={slug ? `/writing/${slug}` : '/writing'} replace />;
};

const App = () => (
	<BrowserRouter>
		<Routes>
			<Route element={<Layout />}>
				<Route index element={<Home />} />
				<Route path='work' element={<WorkIndex />} />
				<Route path='work/:slug' element={<WorkDetail />} />
				<Route path='writing' element={<WritingIndex />} />
				<Route path='writing/:slug' element={<WritingPost />} />
				<Route path='about' element={<About />} />
				<Route path='dateme' element={<DateMe />} />
				<Route path='blog/*' element={<LegacyBlog />} />
				<Route path='projects' element={<Navigate to='/work' replace />} />
				<Route path='links' element={<Navigate to='/#contact' replace />} />
				<Route path='*' element={<NotFound />} />
			</Route>
		</Routes>
	</BrowserRouter>
);

export default App;

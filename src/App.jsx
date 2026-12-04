import { Home, About, Contact, Destinations, SingleDest, NotFound } from '@/pages';


import { BrowserRouter, Route, Routes } from 'react-router';
import {MainLayout} from '@/layouts';

function App() {
	return (
		<BrowserRouter>
			<Routes>
				{/* Main layout */}
				<Route path="/" element={<MainLayout />}>
					<Route index element={<Home />} />
					<Route path="about" element={<About />} />
					<Route path="contact" element={<Contact />} />
					<Route path="destinations" element={<Destinations />} />
					<Route path="destinations/:slug" element={<SingleDest />} />
					<Route path="*" element={<NotFound />} />
				</Route>
			</Routes>
		</BrowserRouter>
	);
};

export default App;


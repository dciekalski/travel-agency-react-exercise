import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Destinations from './pages/Destinations';
import SingleDest from './pages/SingleDest';
import NotFound from './pages/NotFound';
import { BrowserRouter, Route, Routes } from 'react-router';
import MainLayout from './layouts/MainLayout';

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

//   <Route path="/" element={<MainLayout />}>
//     <Route index element={<Home />} />
//     <Route path="about" element={<About />} />
//   </Route>
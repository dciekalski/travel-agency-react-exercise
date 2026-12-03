import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Destinations from './pages/Destinations';
import SingleDest from './pages/SingleDest';
import NotFound from './pages/NotFound';
import { BrowserRouter, Route, Routes } from 'react-router';

function App() {
	return (
	<BrowserRouter>
		<Routes>
			<Route path="/" element={<Home />}/>
			<Route path="about" element={<About />}/>
			<Route path="contact" element={<Contact />} />
			<Route path="destinations" element={<Destinations />} />
			<Route path="destinations/:slug" element={<SingleDest />} />
			<Route path="*" element={<NotFound />} />
		</Routes>
	</BrowserRouter>
	);
};

export default App;


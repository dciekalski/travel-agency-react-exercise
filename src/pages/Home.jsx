
import Search from '../components/Search';
import WhyBook from '../components/WhyBook';
import PopDests from '../components/PopDests';

const Home = () => {
	return (
		<div className='space-y-16'>
			<Search />
			<WhyBook />
			<PopDests />
		</div>
	);
};

export default Home;

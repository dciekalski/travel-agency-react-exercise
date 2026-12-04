import { Link, Outlet } from 'react-router';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const MainLayout = () => (
    <div className='flex flex-col min-h-screen'>
        <Navbar />
        <main className='container mx-auto px-4 py-8 mb-auto'>
            {/* <Link to="/">Home</Link>
            <Link to="/">Home</Link> */}
            <Outlet />
        </main>
        <Footer />
    </div>
);

export default MainLayout;


// <Link to="/" >Home</Link>
// <Link to="/about">About</Link>
// <Link to="/admin">Admin</Link>
// <Link to="/" >Home</Link>
// <Link to="/about">About</Link>
// <Link to="/admin">Admin</Link>
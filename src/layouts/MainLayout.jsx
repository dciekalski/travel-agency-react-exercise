
import { Navbar, Footer } from '@/components';
import { Link, Outlet } from 'react-router';




const MainLayout = () => (
    <div className='flex flex-col min-h-screen'>
        <Navbar />
        <main className='container mx-auto px-4 py-8 mb-auto'>
            <Outlet />
        </main>
        <Footer />
    </div>
);

export default MainLayout;

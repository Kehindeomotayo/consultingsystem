import Navbar from '../../components/Common/Navbar';
import Footer from '../../components/Common/Footer';
import RegisterPage from '@/components/Register/RegisterPage';
import RegisterHero from '@/components/Register/RegisterHero';

export default function Home() {
    return (
        <>
            <Navbar />
            <RegisterHero />
            <RegisterPage />
            <Footer />
        </>
    );
}

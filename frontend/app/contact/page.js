import Navbar from '../../components/Common/Navbar';
import Footer from '../../components/Common/Footer';
import ContactPage from '../../components/Contact/ContactPage';
import ContactHero from '@/components/Contact/ContactHero';

export default function Home() {
    return (
        <>
            <Navbar />
            <ContactHero/>
            <ContactPage />
            <Footer />
        </>
    );
}

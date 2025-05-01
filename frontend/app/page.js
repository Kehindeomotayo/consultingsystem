import Navbar from '../components/Landing/Navbar';
import HeroSection from '../components/Landing/HeroSection';
import MissionSection from '../components/Landing/MissionSection';
import DoctorRegistration from '../components/Landing/DoctorRegistration';
import PatientAccess from '../components/Landing/PatientAccess';
import PackagesSection from '../components/Landing/PackagesSection';
import Footer from '../components/Landing/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <MissionSection />
      <DoctorRegistration />
      <PatientAccess />
      <PackagesSection />
      <Footer />
    </>
  );
}

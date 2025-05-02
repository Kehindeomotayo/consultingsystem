import Navbar from '../../components/Common/Navbar';
import HeroSection from '../../components/Landing/HeroSection';
import MissionSection from '../../components/Landing/MissionSection';
import DoctorRegistration from '../../components/Landing/DoctorRegistration';
import PatientAccess from '../../components/Landing/PatientAccess';
import PackagesSection from '../../components/Landing/PackagesSection';
import Footer from '../../components/Common/Footer';
import PatientWorkflowSection from '../../components/Landing/PatientWorkflowSection';
import DoctorWorkflowSection from '../../components/Landing/DoctorWorkflowSection';

export default function Home() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <MissionSection />
      <DoctorRegistration />
      <PatientAccess />
      <PackagesSection />
      <PatientWorkflowSection/>
      <DoctorWorkflowSection/>      
      <Footer />
    </>
  );
}

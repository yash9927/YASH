import Hero3D from '../components/home/Hero3D';
import AboutSnapshot from '../components/home/AboutSnapshot';
import ServicesGrid from '../components/home/ServicesGrid';
import LocationsStrip from '../components/home/LocationsStrip';
import WhyUs from '../components/home/WhyUs';
import ClientsMarquee from '../components/home/ClientsMarquee';
import CTASection from '../components/home/CTASection';
import PageTransition from '../components/shared/PageTransition';

export default function Home() {
  return (
    <PageTransition>
      <div>
        <Hero3D />
        <AboutSnapshot />
        <ServicesGrid />
        <LocationsStrip />
        <WhyUs />
        <ClientsMarquee />
        <CTASection />
      </div>
    </PageTransition>
  );
}

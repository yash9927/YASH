import Hero from '../components/sections/home/Hero';
import TrustStrip from '../components/sections/home/TrustStrip';
import Stats from '../components/sections/home/Stats';
import AboutPreview from '../components/sections/home/AboutPreview';
import ServicesGrid from '../components/sections/home/ServicesGrid';
import WhyOutsource from '../components/sections/home/WhyOutsource';
import IndustriesGrid from '../components/sections/home/IndustriesGrid';
import WorkforceCategories from '../components/sections/home/WorkforceCategories';
import ProcessTimeline from '../components/sections/home/ProcessTimeline';
import WorkforceManagement from '../components/sections/home/WorkforceManagement';
import Compliance from '../components/sections/home/Compliance';
import ClientBenefits from '../components/sections/home/ClientBenefits';
import Testimonials from '../components/sections/home/Testimonials';
import FAQ from '../components/sections/home/FAQ';
import CTASection from '../components/sections/home/CTASection';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      <TrustStrip />
      <Stats />
      <AboutPreview />
      <ServicesGrid />
      <WhyOutsource />
      <IndustriesGrid />
      <WorkforceCategories />
      <ProcessTimeline />
      <WorkforceManagement />
      <Compliance />
      <ClientBenefits />
      <Testimonials />
      <FAQ />
      <CTASection />
    </div>
  );
}

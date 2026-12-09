import PageHero from '../components/layout/PageHero';
import ServicesGrid from '../components/sections/home/ServicesGrid';

export default function Services() {
  return (
    <div>
      <PageHero 
        title="Our Manpower Solutions" 
        description="Comprehensive workforce support tailored to your operational environment."
      />
      <div className="py-8">
        <ServicesGrid />
      </div>
    </div>
  );
}

import PageHero from '../components/layout/PageHero';
import IndustriesGrid from '../components/sections/home/IndustriesGrid';

export default function Industries() {
  return (
    <div>
      <PageHero 
        title="Industries We Serve" 
        description="Providing structured workforce solutions across major operational sectors."
      />
      <div className="py-8">
        <IndustriesGrid />
      </div>
    </div>
  );
}

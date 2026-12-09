import SectionHeading from '../../ui/SectionHeading';
import { motion } from 'framer-motion';

export default function WhyOutsource() {
  const points = [
    {
      title: "FLEXIBLE WORKFORCE",
      desc: "Scale manpower according to production, seasonal or project requirements."
    },
    {
      title: "FASTER DEPLOYMENT",
      desc: "Structured sourcing and deployment processes help businesses respond to workforce requirements quickly."
    },
    {
      title: "SCREENED WORKFORCE",
      desc: "Workers are evaluated against the role and operational requirements before deployment."
    },
    {
      title: "WORKFORCE SUPPORT",
      desc: "Our team remains involved beyond initial deployment to support ongoing workforce requirements."
    },
    {
      title: "REPLACEMENT ASSISTANCE",
      desc: "Workforce replacement coordination helps reduce disruption when staffing availability changes."
    },
    {
      title: "STRUCTURED ADMINISTRATION",
      desc: "Organized workforce documentation, attendance coordination and payroll support help simplify day-to-day administration."
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        <SectionHeading 
          title="Why Businesses Choose Jay Mata Di Corporate"
          subtitle="Focus on Your Business. Let Us Manage the Workforce Complexity."
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {points.map((point, index) => (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              key={point.title}
              className="border-l-4 border-accent pl-6 py-2"
            >
              <h4 className="font-bold text-lg text-primary mb-2">{point.title}</h4>
              <p className="text-muted">{point.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

import SectionHeading from '../../ui/SectionHeading';
import { motion } from 'framer-motion';

export default function ClientBenefits() {
  const benefits = [
    {
      title: "REDUCE RECRUITMENT BURDEN",
      desc: "Spend less operational time repeatedly sourcing workers."
    },
    {
      title: "SCALE WHEN REQUIRED",
      desc: "Increase workforce capacity for seasonal demand, expansion and projects."
    },
    {
      title: "MAINTAIN OPERATIONAL CONTINUITY",
      desc: "Replacement coordination can help reduce staffing disruptions."
    },
    {
      title: "FOCUS ON CORE OPERATIONS",
      desc: "Allow your internal teams to focus on production, customers and business growth."
    }
  ];

  return (
    <section className="py-20 bg-soft">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        <SectionHeading 
          title="Reduce Workforce Complexity. Focus on Operations."
          alignment="center"
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              className="bg-white p-8 rounded-xl border border-border shadow-sm hover:shadow-md transition-shadow"
            >
              <h3 className="text-xl font-bold text-primary mb-3">{benefit.title}</h3>
              <p className="text-muted text-lg">{benefit.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

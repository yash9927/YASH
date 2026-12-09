import SectionHeading from '../../ui/SectionHeading';
import { motion } from 'framer-motion';

export default function WorkforceCategories() {
  const categories = [
    "Production Workers",
    "Machine Operators",
    "Assembly Workers",
    "Warehouse Associates",
    "Pickers",
    "Packers",
    "Loaders",
    "Helpers",
    "Packaging Workers",
    "Technicians",
    "Electricians",
    "Maintenance Staff",
    "Housekeeping Staff",
    "Security Personnel",
    "Supervisors",
    "Office Support"
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        <SectionHeading 
          title="People for Every Operational Requirement"
          alignment="center"
        />
        
        <div className="flex flex-wrap justify-center gap-4 mt-8">
          {categories.map((category, index) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.3 }}
              className="px-6 py-3 bg-soft text-primary font-semibold rounded-full border border-border hover:bg-primary hover:text-white transition-colors cursor-default shadow-sm"
            >
              {category}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

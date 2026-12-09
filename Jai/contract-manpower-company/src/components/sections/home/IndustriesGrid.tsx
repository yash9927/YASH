import SectionHeading from '../../ui/SectionHeading';
import Card from '../../ui/Card';
import { industries } from '../../../data/industries';
import { motion } from 'framer-motion';

export default function IndustriesGrid() {
  return (
    <section className="py-20 bg-soft">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        <SectionHeading 
          title="Industries We Serve"
          subtitle="Different industries need different workforce capabilities. Our manpower solutions can be structured around the operational requirements of each business."
        />
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {industries.map((industry, index) => {
            const Icon = industry.icon;
            return (
              <motion.div
                key={industry.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05, duration: 0.3 }}
              >
                <Card className="h-full flex flex-col items-center text-center p-6 border-transparent hover:border-border bg-white transition-all">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4 text-primary">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-primary mb-2 uppercase tracking-wide">
                    {industry.name}
                  </h3>
                  <p className="text-sm text-muted">
                    {industry.description}
                  </p>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

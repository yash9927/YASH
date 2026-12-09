import { companyConfig } from '../../../data/config';
import { motion } from 'framer-motion';

export default function Stats() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {companyConfig.stats.map((stat, index) => (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              key={stat.label} 
              className="text-center p-6 rounded-lg bg-soft border border-border"
            >
              <div className="text-4xl font-bold text-primary mb-2">{stat.value}</div>
              <div className="text-sm font-medium text-muted uppercase tracking-wider">{stat.label}</div>
            </motion.div>
          ))}
        </div>
        <p className="text-center text-xs text-gray-400 mt-6 italic">
          *Replace these figures with verified company data before launch.
        </p>
      </div>
    </section>
  );
}

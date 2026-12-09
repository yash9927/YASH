import { motion } from 'framer-motion';
import { industries } from '../../data/siteData';
import Section from '../ui/Section';

export default function Industries({ label = 'Plan Your Enquiry', heading = 'Tell Us What You Need' }) {
  return (
    <Section bg="soft">
      <div className="text-center mb-12 md:mb-16">
        {label && (
          <span className="text-vertex-primary font-semibold tracking-wider uppercase text-sm mb-4 block">
            {label}
          </span>
        )}
        <h2 className="text-3xl md:text-4xl font-bold">{heading}</h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {industries.map((industry, index) => {
          const Icon = industry.icon;
          return (
            <motion.div
              key={industry.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-vertex-light-gray hover:shadow-md transition-shadow group flex flex-col items-center text-center"
            >
              <div className="w-16 h-16 rounded-full bg-vertex-soft text-vertex-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Icon size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-3">{industry.name}</h3>
              <p className="text-vertex-dark-gray">{industry.description}</p>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}

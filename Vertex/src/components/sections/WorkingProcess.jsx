import { motion } from 'framer-motion';
import { processSteps } from '../../data/siteData';
import Section from '../ui/Section';

export default function WorkingProcess({ label = 'How It Works', heading = 'From Requirement to Enquiry' }) {
  return (
    <Section bg="white">
      <div className="text-center mb-12 md:mb-16">
        {label && (
          <span className="text-vertex-primary font-semibold tracking-wider uppercase text-sm mb-4 block">
            {label}
          </span>
        )}
        <h2 className="text-3xl md:text-4xl font-bold">{heading}</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
        {/* Connection line for desktop */}
        <div className="hidden lg:block absolute top-12 left-[12%] right-[12%] h-[2px] bg-vertex-light-gray -z-10" />
        
        {processSteps.map((step, index) => (
          <motion.div 
            key={step.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="flex flex-col items-center text-center relative"
          >
            <div className="w-24 h-24 rounded-full bg-white border-4 border-vertex-soft shadow-lg flex items-center justify-center text-2xl font-bold text-vertex-primary mb-6">
              {step.id}
            </div>
            <h3 className="text-xl font-semibold mb-4">{step.title}</h3>
            <p className="text-vertex-dark-gray">{step.description}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

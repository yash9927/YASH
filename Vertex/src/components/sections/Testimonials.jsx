import { motion } from 'framer-motion';

import { companyHighlights } from '../../data/siteData';
import Section from '../ui/Section';

export default function Testimonials({ label, heading }) {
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

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {companyHighlights.map((testimonial, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-vertex-bg p-8 rounded-2xl shadow-sm border border-vertex-light-gray"
          >
            <div className="text-vertex-primary mb-6"><testimonial.icon size={28} /></div>
            <p className="text-lg text-vertex-dark-gray mb-6">
              {testimonial.text}
            </p>
            <div className="font-semibold text-vertex-black">
              {testimonial.name}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

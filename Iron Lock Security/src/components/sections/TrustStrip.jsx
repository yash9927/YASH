import React from 'react';
import { motion } from 'framer-motion';

const TrustStrip = () => {
  const categories = [
    "Security Services",
    "Manpower Solutions",
    "Industrial Staffing",
    "Facility Support"
  ];

  return (
    <div className="w-full bg-brand-dark py-6 border-b border-brand-navy/50">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-4">
        
        {/* Intro Label */}
        <div className="shrink-0 flex items-center md:border-r md:border-brand-navy/50 md:pr-8">
          <span className="text-[11px] font-bold tracking-[0.2em] text-brand-muted uppercase">Specialized In</span>
        </div>

        {/* Categories */}
        <div className="w-full flex flex-wrap justify-center md:justify-around items-center gap-x-8 gap-y-4">
          {categories.map((category, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="flex items-center text-brand-light/90 font-semibold text-sm md:text-base tracking-wide"
            >
              <span className="w-1 h-1 bg-brand-accent rounded-full mr-3 opacity-50"></span>
              {category}
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default TrustStrip;

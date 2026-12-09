import React from 'react';
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';

export default function LocationsStrip() {
  // Authentic locations explicitly extracted from AMPL Company Profile
  const authenticLocations = [
    { city: 'Ghaziabad', state: 'UP (Head Office)' },
    { city: 'Noida & Gr. Noida', state: 'UP' },
    { city: 'Bangalore', state: 'Karnataka' },
    { city: 'Indore / Pithampur', state: 'MP' },
    { city: 'Bhiwadi', state: 'Rajasthan' },
    { city: 'Sanand / Gandhidham', state: 'Gujarat' },
    { city: 'Faridabad', state: 'Haryana' },
    { city: 'Haridwar', state: 'UK' },
    { city: 'Kala Amb', state: 'Himachal' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const pillVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 20 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <section className="py-24 bg-lightgray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

        <div className="mb-14">
          <div className="text-orange font-heading font-bold text-sm tracking-widest uppercase mb-4 flex items-center justify-center gap-2">
            <span className="w-8 h-0.5 bg-orange rounded-full" />
            Where We Operate
            <span className="w-8 h-0.5 bg-orange rounded-full" />
          </div>
          <h2 className="font-heading text-4xl sm:text-5xl font-extrabold text-navy">
            Serving Greater Noida
          </h2>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="flex flex-wrap justify-center gap-4 sm:gap-5 max-w-5xl mx-auto"
        >
          {authenticLocations.map((loc, idx) => (
            <motion.div
              key={idx}
              variants={pillVariants}
              whileHover={{ y: -4, backgroundColor: 'var(--color-primary)', color: 'var(--color-background)' }}
              className="group flex items-center gap-3 bg-white px-6 py-3.5 rounded-2xl border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 cursor-default text-navy"
            >
              <div className="bg-orange/10 p-1.5 rounded-full group-hover:bg-orange/20 transition-colors">
                <MapPin className="text-orange" size={18} strokeWidth={2.5} />
              </div>
              <span className="font-body font-bold text-sm">
                {loc.city} <span className="text-gray-400 font-medium group-hover:text-white/60 px-1">|</span> <span className="font-semibold opacity-70">{loc.state}</span>
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

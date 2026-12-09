import React from 'react';
import { motion } from 'framer-motion';
import { stats } from '../../data/siteData';

const StatsBar = () => {
  return (
    <section className="py-20 bg-brand-light border-y border-brand-navy/5">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-12 gap-x-6 md:gap-x-0">
          {stats.map((stat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className={`flex flex-col items-center justify-center text-center ${idx !== stats.length - 1 ? 'md:border-r md:border-brand-navy/10' : ''}`}
            >
              <span className="text-[36px] md:text-[64px] font-black tracking-tighter text-brand-dark leading-none mb-3">
                {stat.value}
              </span>
              <span className="text-xs md:text-sm font-bold tracking-[0.1em] md:tracking-[0.15em] text-brand-muted uppercase">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsBar;
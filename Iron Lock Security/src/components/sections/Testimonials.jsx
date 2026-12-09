import React from 'react';
import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';
import { testimonials } from '../../data/siteData';

const Testimonials = () => {
  return (
    <section className="py-20 md:py-32 bg-brand-light">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-3 mb-4"
          >
            <span className="w-8 h-[2px] bg-brand-accent"></span>
            <span className="text-sm font-bold tracking-[0.2em] text-brand-navy uppercase">Client Success</span>
            <span className="w-8 h-[2px] bg-brand-accent"></span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-[36px] md:text-[48px] font-extrabold leading-[1.1] tracking-tight text-brand-dark"
          >
            TRUSTED BY LEADERS
          </motion.h2>
        </div>

        {/* Premium 2x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              className="bg-white p-8 md:p-10 rounded-2xl shadow-sm hover:shadow-premium transition-shadow duration-300 relative border border-gray-100"
            >
              {/* Quote Mark Decoration */}
              <div className="absolute top-8 right-8 text-brand-light">
                <Quote fill="currentColor" size={80} className="opacity-50" />
              </div>
              
              <div className="relative z-10 flex flex-col h-full">
                {/* 5-Star Rating */}
                <div className="flex gap-1 mb-6 text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={18} fill="currentColor" />
                  ))}
                </div>
                
                <p className="text-lg md:text-xl text-brand-dark font-medium leading-relaxed mb-8 flex-1">
                  "{testimonial.text}"
                </p>
                
                <div className="flex items-center gap-4 mt-auto">
                  <div className="w-12 h-12 rounded-full bg-brand-navy flex items-center justify-center text-white font-bold text-lg">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-dark text-[15px]">{testimonial.name}</h4>
                    <p className="text-sm font-semibold text-brand-muted uppercase tracking-wider">Verified Client</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
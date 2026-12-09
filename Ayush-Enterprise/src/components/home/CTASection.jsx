import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function CTASection() {
  return (
    <section className="relative py-28 bg-navy overflow-hidden">

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="bg-white/5 border border-white/10 p-10 sm:p-16 rounded-[2.5rem] backdrop-blur-md shadow-2xl"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-orange/20 px-4 py-1.5 mb-8 border border-orange/30">
            <span className="font-heading text-xs font-bold uppercase tracking-widest text-orange">
              For Long Lasting Relationships
            </span>
          </div>

          <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-tight tracking-tight">
            Our Search For Excellence <br className="hidden md:block" />
            <span className="text-orange">
              Will Never Die
            </span>
          </h2>

          <p className="font-body text-lg text-white/70 mb-10 max-w-2xl mx-auto leading-relaxed">
            Keep your project moving with dependable earthmoving equipment and responsive local support.
          </p>

          <Link
            to="/contact"
            className="inline-flex items-center justify-center px-10 py-4 rounded-xl font-body font-extrabold text-base bg-orange text-white hover:bg-white hover:text-navy transition-all duration-300 shadow-sm hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-navy"
          >
            Connect With Our Experts
            <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function CTASection() {
  return (
    <section className="relative py-28 bg-navy overflow-hidden">

      {/* Premium abstract background geometry */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[50vw] h-[50vw] bg-cobalt rounded-full blur-[120px] opacity-40 -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-[40vw] h-[40vw] bg-orange rounded-full blur-[150px] opacity-20 translate-y-1/2 -translate-x-1/3" />

        {/* Fine grid overlay */}
        <div
          className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '32px 32px' }}
        />
      </div>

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
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange to-sky">
              Will Never Die
            </span>
          </h2>

          <p className="font-body text-lg text-white/70 mb-10 max-w-2xl mx-auto leading-relaxed">
            We never consider our ultimate relationship with our principal on a single deal basis. Partner with AMPL for sustained growth and compliance.
          </p>

          <Link
            to="/contact"
            className="inline-flex items-center justify-center px-10 py-4 rounded-xl font-body font-extrabold text-base bg-orange text-white hover:bg-white hover:text-navy transition-all duration-300 shadow-[0_10px_30px_rgba(245,130,31,0.3)] hover:shadow-[0_10px_40px_rgba(255,255,255,0.3)] hover:-translate-y-1"
          >
            Connect With Our Experts
            <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
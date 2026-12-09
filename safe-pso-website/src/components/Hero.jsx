import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Phone, ArrowRight, Star, Clock, Award, ShieldAlert } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] lg:min-h-[92vh] flex items-center justify-center bg-[#0E1626] text-white overflow-hidden">
      {/* Background Hero Image with Dark Navy Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=2000&q=80"
          alt="Safe PSO Security Background"
          className="w-full h-full object-cover object-center opacity-25 scale-105"
        />
        {/* Navy Gradient layers */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0E1626] via-[#0E1626]/85 to-[#0E1626]/90" />
        <div className="absolute inset-0 bg-shield-dark-pattern opacity-40" />
        <div className="absolute top-1/4 -right-20 w-96 h-96 bg-[#B8893A]/10 rounded-full blur-3xl pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 text-center flex flex-col items-center">
        {/* Top Trust Badge: Google Reviews Rating */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-[#B8893A]/40 text-xs sm:text-sm font-medium mb-8 text-[#FBF6EA] shadow-lg"
        >
          <div className="flex text-[#D9B96A]">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-3.5 h-3.5 fill-[#D9B96A] text-[#D9B96A]" />
            ))}
          </div>
          <span className="font-semibold text-white">5.0 Stars</span>
          <span className="text-white/40">•</span>
          <span className="text-[#D9B96A] font-semibold">951+ Verified Google Reviews</span>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="font-serif text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white max-w-5xl leading-[1.15] mb-6"
        >
          Ground-Level Security Built on{' '}
          <span className="gold-gradient-text">Discipline</span>,{' '}
          <span className="gold-gradient-text">Loyalty</span> and{' '}
          <span className="gold-gradient-text">Pure Trust</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="text-base sm:text-lg md:text-xl text-slate-300 max-w-3xl leading-relaxed mb-10"
        >
          Licensed armed PSOs, ex-servicemen, bodyguards and event bouncers across Delhi NCR. 24/7 availability and 2-hour rapid deployment.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 w-full sm:w-auto"
        >
          <Link
            to="/contact#booking-form"
            className="w-full sm:w-auto gold-gradient-bg text-[#0E1626] font-bold text-base px-8 py-4 rounded-xl shadow-xl hover:brightness-105 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 group"
          >
            <span>Request Security Now</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>

          <a
            href="tel:+919990266712"
            className="w-full sm:w-auto border-2 border-white/80 hover:border-[#D9B96A] text-white hover:text-[#D9B96A] font-bold text-base px-7 py-3.5 rounded-xl backdrop-blur-xs hover:bg-white/5 transition-all flex items-center justify-center gap-2.5"
          >
            <Phone className="w-5 h-5 text-[#B8893A]" />
            <span>Call 099902 66712</span>
          </a>
        </motion.div>

        {/* Hero Features Strip */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 w-full max-w-4xl pt-8 border-t border-white/10 text-left"
        >
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-[#D9B96A] shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <p className="text-white font-bold text-xs sm:text-sm">2-Hour Rapid</p>
              <p className="text-slate-400 text-[11px] sm:text-xs">Deployment in NCR</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-[#D9B96A] shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-white font-bold text-xs sm:text-sm">100% Verified</p>
              <p className="text-slate-400 text-[11px] sm:text-xs">All-India Arms Lic.</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-[#D9B96A] shrink-0">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <p className="text-white font-bold text-xs sm:text-sm">Zero Advance</p>
              <p className="text-slate-400 text-[11px] sm:text-xs">Pay after evaluation</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-[#D9B96A] shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <p className="text-white font-bold text-xs sm:text-sm">Ex-Servicemen</p>
              <p className="text-slate-400 text-[11px] sm:text-xs">BSF & Army Cadres</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

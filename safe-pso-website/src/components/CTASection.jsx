import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Shield, ArrowRight, Clock, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CTASection({
  title = "Ready for Elite Ground-Level Protection in Delhi NCR?",
  subtitle = "Our operations desk is active 24/7. Get licensed armed PSOs or robust event bouncers deployed at your venue within 2 hours. Pay only after evaluating the team.",
  buttonText = "Deploy Security Now",
  showPhone = true
}) {
  return (
    <section className="bg-[#0E1626] text-white py-16 sm:py-24 relative overflow-hidden border-t border-[#B8893A]/30">
      <div className="absolute inset-0 bg-shield-dark-pattern opacity-40 pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-[#B8893A]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#B8893A]/20 border border-[#B8893A]/40 text-xs sm:text-sm text-[#D9B96A] font-medium mb-6">
            <Clock className="w-4 h-4" />
            <span>2-Hour Rapid Response Deployment</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-6 leading-tight">
            {title}
          </h2>

          <p className="text-base sm:text-lg md:text-xl text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed">
            {subtitle}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
            <Link
              to="/contact#booking-form"
              className="w-full sm:w-auto gold-gradient-bg text-[#0E1626] font-bold text-base px-8 py-4 rounded-xl shadow-xl hover:brightness-105 transition-all flex items-center justify-center gap-2 group"
            >
              <span>{buttonText}</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>

            {showPhone && (
              <a
                href="tel:+919990266712"
                className="w-full sm:w-auto border-2 border-white/70 hover:border-[#D9B96A] text-white hover:text-[#D9B96A] font-bold text-base px-7 py-3.5 rounded-xl transition-all flex items-center justify-center gap-2.5 backdrop-blur-xs hover:bg-white/5"
              >
                <Phone className="w-5 h-5 text-[#B8893A]" />
                <span>Call +91 99902 66712</span>
              </a>
            )}
          </div>

          <div className="mt-8 flex items-center justify-center gap-6 text-xs text-slate-400">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" /> No Advance Scams
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" /> 100% Verified Credentials
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

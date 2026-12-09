import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Clock, Phone, Award, CheckCircle2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

import SEO from '../components/SEO';
import SectionHeading from '../components/SectionHeading';
import ServiceCard from '../components/ServiceCard';
import CTASection from '../components/CTASection';
import { services } from '../data/services';

export default function Services() {
  return (
    <>
      <SEO
        title="Armed PSOs, Bouncers & Gunman Services in Delhi NCR"
        description="Comprehensive personal security services in Delhi, Gurgaon, Noida. Armed PSOs, ex-servicemen gunmen, event bouncers and lady bouncers starting at ₹1,500/day."
        canonical="/services"
      />

      {/* Header */}
      <section className="bg-[#0E1626] text-white py-20 lg:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-shield-dark-pattern opacity-40 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#B8893A]/20 border border-[#B8893A]/40 text-xs sm:text-sm text-[#D9B96A] font-medium mb-4">
              <Shield className="w-4 h-4" />
              <span>Transparent Pricing • 2-Hour Rapid Response</span>
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              Our Security Services
            </h1>
            <p className="text-base sm:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Explore our comprehensive range of licensed armed PSOs, ex-servicemen, event bouncers, and VIP protection staff across Delhi NCR.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Pricing Comparison Table & Highlights */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Service Offerings"
            title="Choose Your Security Cadre"
            subtitle="Transparent pricing per 8-hour shift. No advance payment required before staff arrives at your location."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {services.map((svc, idx) => (
              <ServiceCard key={svc.id} service={svc} index={idx} />
            ))}
          </div>

          {/* Special Service Notes Box */}
          <div className="mt-16 bg-[#FBF6EA] border border-[#B8893A]/40 rounded-2xl p-6 sm:p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#B8893A] text-white flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-[#0E1626] text-base mb-1">
                    Flexible Shift Options
                  </h4>
                  <p className="text-xs text-[#4B5563]">
                    Available in standard 8-hour shifts, 12-hour continuous shifts, 24-hour residential stays, or monthly retainers.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#B8893A] text-white flex items-center justify-center shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-[#0E1626] text-base mb-1">
                    Custom Dress Codes
                  </h4>
                  <p className="text-xs text-[#4B5563]">
                    Choose between executive black business suits, black tactical security uniforms, or discreet civil attire for covert protection.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#B8893A] text-white flex items-center justify-center shrink-0">
                  <Shield className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-[#0E1626] text-base mb-1">
                    Outstation & Convoy Travel
                  </h4>
                  <p className="text-xs text-[#4B5563]">
                    All-India licensed weapons allow seamless multi-state transit across Punjab, UP, Haryana, Rajasthan, and Himachal.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection />
    </>
  );
}

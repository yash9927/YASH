import React from 'react';
import { motion } from 'framer-motion';
import { HelpCircle, Phone, MessageSquare, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

import SEO from '../components/SEO';
import SectionHeading from '../components/SectionHeading';
import FAQAccordion from '../components/FAQAccordion';
import CTASection from '../components/CTASection';
import { faqs } from '../data/faqs';

export default function FAQ() {
  // FAQPage Schema JSON-LD
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer
      }
    }))
  };

  return (
    <>
      <SEO
        title="Frequently Asked Questions (FAQ) | Safe PSO Security"
        description="Get answers about booking armed PSOs, ex-servicemen, bodyguards and bouncers in Delhi NCR. Deployment time, pricing, firearm licensing, and zero advance payment policy."
        canonical="/faq"
        schema={faqSchema}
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
              <HelpCircle className="w-4 h-4" />
              <span>Clear & Transparent Guidance</span>
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              Frequently Asked Questions
            </h1>
            <p className="text-base sm:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Find transparent answers regarding our rapid 2-hour deployment, weapon licensing verification, zero-advance policy, and pricing.
            </p>
          </motion.div>
        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Got Questions?"
            title="Everything You Need to Know"
            subtitle="Click on any question below to see detailed answers regarding our armed PSOs, ex-servicemen, and bouncer squads."
          />

          <FAQAccordion items={faqs} />

          {/* Still Have Questions Box */}
          <div className="mt-16 bg-[#F7F8FA] border border-[#E4E7EC] rounded-2xl p-8 text-center max-w-2xl mx-auto">
            <h3 className="font-serif font-bold text-xl text-[#0E1626] mb-2">
              Have a Specific or High-Risk Security Query?
            </h3>
            <p className="text-sm text-[#4B5563] mb-6">
              Our operations chief is available 24/7 to discuss customized interstate escort convoys, farmhouse night perimeters, or urgent deployments.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="tel:+919990266712"
                className="w-full sm:w-auto px-6 py-3 rounded-xl gold-gradient-bg text-[#0E1626] font-bold text-sm shadow-md hover:brightness-105 transition-all flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4" />
                <span>Call 099902 66712</span>
              </a>
              <Link
                to="/contact#booking-form"
                className="w-full sm:w-auto px-6 py-3 rounded-xl border border-[#E4E7EC] hover:border-[#B8893A] bg-white text-[#0E1626] font-semibold text-sm transition-colors"
              >
                Send Online Message
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection />
    </>
  );
}

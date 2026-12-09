import React from 'react';
import { motion } from 'framer-motion';
import { Star, CheckCircle, ExternalLink, Quote, ShieldCheck } from 'lucide-react';

import SEO from '../components/SEO';
import SectionHeading from '../components/SectionHeading';
import CTASection from '../components/CTASection';
import { reviews, reviewsConfig } from '../data/reviews';

export default function Reviews() {
  return (
    <>
      <SEO
        title="Client Reviews & Testimonials | 5.0 Star Rated (951+ Reviews)"
        description="Read authentic verified Google reviews for Safe PSO Bouncer Services. 951+ high-profile corporate leaders and private hosts trust our armed PSOs and event bouncers."
        canonical="/reviews"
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
              <Star className="w-4 h-4 fill-[#D9B96A]" />
              <span>5.0 Rating • 951+ Google Testimonials</span>
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              Client Testimonials & Reviews
            </h1>
            <p className="text-base sm:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Read direct feedback from corporate clients, warehouse directors, wedding organizers, and private families who rely on our armed PSOs and bouncers.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Aggregate Score Card */}
      <section className="py-12 bg-[#F7F8FA] border-b border-[#E4E7EC]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl border border-[#B8893A]/30 p-8 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
            <div className="flex items-center gap-6">
              <div className="w-20 h-20 rounded-2xl bg-[#0E1626] text-white flex flex-col items-center justify-center shrink-0 border border-[#B8893A]/50 shadow-md">
                <span className="text-3xl font-black font-serif text-[#D9B96A]">5.0</span>
                <div className="flex text-[#D9B96A] mt-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-[#D9B96A]" />
                  ))}
                </div>
              </div>
              <div>
                <h3 className="font-serif font-bold text-xl text-[#0E1626] mb-1">
                  Outstanding Customer Satisfaction
                </h3>
                <p className="text-sm text-[#4B5563]">
                  Based on <strong>951+ verified reviews</strong> on Google Business Profile across Delhi NCR.
                </p>
              </div>
            </div>

            <a
              href={reviewsConfig.googleReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 px-6 py-3 rounded-xl gold-gradient-bg text-[#0E1626] font-bold text-xs sm:text-sm shadow-md hover:brightness-105 transition-all flex items-center gap-2"
            >
              <span>Write a Review</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Verified Experiences"
            title="Real Client Feedback"
            subtitle="Honest impressions from real deployments in Delhi, Gurgaon, Noida, Greater Noida, and Chandigarh."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {reviews.map((rev, idx) => (
              <motion.div
                key={rev.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="bg-white rounded-2xl p-7 border border-[#E4E7EC] hover:border-[#B8893A]/40 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between relative group"
              >
                <Quote className="absolute top-6 right-6 w-12 h-12 text-[#B8893A]/10 pointer-events-none" />

                <div>
                  {/* Star Rating & Date */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex text-[#B8893A]">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-[#B8893A]" />
                      ))}
                    </div>
                    <span className="text-xs text-slate-400 font-medium">{rev.date}</span>
                  </div>

                  {/* Comment */}
                  <p className="text-sm sm:text-base text-[#1C2535] leading-relaxed mb-6 italic">
                    "{rev.comment}"
                  </p>
                </div>

                {/* Author Info */}
                <div className="pt-4 border-t border-[#E4E7EC] flex items-center justify-between">
                  <div>
                    <h4 className="font-serif font-bold text-base text-[#0E1626] flex items-center gap-1.5">
                      {rev.name}
                      {rev.verified && (
                        <CheckCircle className="w-4 h-4 text-emerald-600 inline" title="Verified Customer" />
                      )}
                    </h4>
                    <p className="text-xs text-[#9C7229] font-medium">
                      {rev.service} • {rev.location}
                    </p>
                  </div>
                  <span className="text-[11px] font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                    Google
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection />
    </>
  );
}

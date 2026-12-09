import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  CheckCircle2,
  Clock,
  Phone,
  ArrowRight,
  ShieldAlert,
  Award,
  Users,
  Shield,
  Star,
  CheckCircle,
  HelpCircle
} from 'lucide-react';

import SEO from '../components/SEO';
import SectionHeading from '../components/SectionHeading';
import CTASection from '../components/CTASection';
import { services } from '../data/services';

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const whatsappMessage = encodeURIComponent(`Hi, I want to book ${service.title}`);
  const whatsappUrl = `https://wa.me/919990266712?text=${whatsappMessage}`;

  return (
    <>
      <SEO
        title={`${service.title} in Delhi NCR`}
        description={service.description}
        canonical={`/services/${service.slug}`}
      />

      {/* Header */}
      <section className="bg-[#0E1626] text-white py-16 lg:py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-shield-dark-pattern opacity-40 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col items-start">
            {/* Breadcrumbs */}
            <div className="flex items-center gap-2 text-xs text-slate-400 mb-4">
              <Link to="/" className="hover:text-[#D9B96A]">Home</Link>
              <span>/</span>
              <Link to="/services" className="hover:text-[#D9B96A]">Services</Link>
              <span>/</span>
              <span className="text-[#D9B96A] font-semibold">{service.shortTitle}</span>
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#B8893A]/20 border border-[#B8893A]/40 text-xs text-[#D9B96A] font-medium mb-3">
              <Clock className="w-3.5 h-3.5" />
              <span>{service.deploymentTimeline}</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4 max-w-4xl leading-tight">
              {service.title}
            </h1>

            <p className="text-base sm:text-xl text-slate-300 max-w-3xl leading-relaxed">
              {service.tagline}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Column: Details */}
            <div className="lg:col-span-8 space-y-10">
              {/* Photo Showcase */}
              <div className="relative rounded-2xl overflow-hidden shadow-lg border border-[#E4E7EC] h-80 sm:h-96">
                <img
                  src={service.imageUrl}
                  alt={service.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-[#0E1626]/85 backdrop-blur-xs border border-white/10 text-white flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5 text-[#D9B96A]" />
                    <span className="text-xs sm:text-sm font-semibold">100% Verified Arms License & Police Clearance</span>
                  </div>
                  <span className="text-xs bg-[#B8893A] text-[#0E1626] font-bold px-2.5 py-1 rounded">
                    {service.rating}
                  </span>
                </div>
              </div>

              {/* Service Description */}
              <div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0E1626] mb-4">
                  Overview & Tactical Scope
                </h2>
                <div className="h-1 w-14 gold-gradient-bg rounded-full mb-5" />
                <p className="text-base sm:text-lg text-[#4B5563] leading-relaxed mb-4">
                  {service.fullDescription}
                </p>
                <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">
                  {service.description}
                </p>
              </div>

              {/* Key Features Grid */}
              <div>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#0E1626] mb-5">
                  Core Capabilities & Protective Features
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {service.features.map((feat, idx) => (
                    <div
                      key={idx}
                      className="p-5 rounded-2xl bg-[#F7F8FA] border border-[#E4E7EC] hover:border-[#B8893A]/40 transition-colors"
                    >
                      <div className="flex items-center gap-2 text-[#9C7229] font-serif font-bold text-base mb-1.5">
                        <CheckCircle2 className="w-5 h-5 text-[#B8893A] shrink-0" />
                        <h4>{feat.title}</h4>
                      </div>
                      <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed">
                        {feat.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Suitable For Scenarios */}
              <div className="p-6 sm:p-8 rounded-2xl bg-[#FBF6EA] border border-[#B8893A]/40">
                <h3 className="font-serif text-xl font-bold text-[#0E1626] mb-4 flex items-center gap-2">
                  <Award className="w-5 h-5 text-[#B8893A]" />
                  Ideal Applications & Recommended For
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {service.suitableFor.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#0E1626] font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#B8893A] mt-2 shrink-0"></span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Security Scam Warning */}
              <div className="p-5 rounded-2xl bg-white border border-[#B8893A]/50 shadow-sm flex items-start gap-3.5">
                <ShieldAlert className="w-6 h-6 text-[#B8893A] shrink-0 mt-0.5" />
                <div className="text-xs sm:text-sm text-[#4B5563]">
                  <strong className="text-[#0E1626] font-semibold">Strict No Advance Payment:</strong> You do not pay anything until our security staff arrives at your location, presents credentials, and takes post.
                </div>
              </div>
            </div>

            {/* Right Column: Pricing & Booking Card (Sticky) */}
            <div className="lg:col-span-4">
              <div className="sticky top-24 bg-white rounded-2xl border border-[#B8893A]/40 shadow-xl p-6 sm:p-8 space-y-6">
                {/* Price Display */}
                <div className="pb-6 border-b border-[#E4E7EC]">
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Transparent Pricing
                  </span>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="font-serif text-3xl sm:text-4xl font-black text-[#0E1626]">
                      {service.price}
                    </span>
                    {service.originalPrice && (
                      <span className="text-base text-slate-400 line-through">
                        {service.originalPrice}
                      </span>
                    )}
                  </div>
                  <span className="text-xs text-[#9C7229] font-medium block mt-1">
                    {service.duration} • 2-Hour NCR Deployment
                  </span>
                </div>

                {/* Key Checklist */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#0E1626]">
                    Included in this Deployment:
                  </h4>
                  <ul className="space-y-2.5 text-xs sm:text-sm text-[#4B5563]">
                    {service.keyPoints.map((pt, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Buttons */}
                <div className="space-y-3 pt-2">
                  <Link
                    to={`/contact?service=${service.slug}#booking-form`}
                    className="w-full py-3.5 rounded-xl gold-gradient-bg text-[#0E1626] hover:brightness-105 font-bold text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
                  >
                    <span>Book This Service</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-sm transition-all flex items-center justify-center gap-2 shadow-xs"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M12.004 0C5.385 0 .02 5.365.02 11.984c0 2.109.55 4.168 1.594 5.981L0 24l6.195-1.587a11.94 11.94 0 0 0 5.809 1.57h.005c6.618 0 11.98-5.365 11.98-11.984.001-3.203-1.244-6.213-3.51-8.479A11.905 11.905 0 0 0 12.004 0z" />
                    </svg>
                    <span>WhatsApp Enquiry</span>
                  </a>

                  <a
                    href="tel:+919990266712"
                    className="w-full py-3 rounded-xl border border-[#E4E7EC] hover:border-[#B8893A] text-[#0E1626] font-semibold text-xs sm:text-sm transition-colors flex items-center justify-center gap-2"
                  >
                    <Phone className="w-4 h-4 text-[#B8893A]" />
                    <span>Call 099902 66712 (Instant)</span>
                  </a>
                </div>

                <div className="text-[11px] text-center text-slate-400">
                  Operations desk active 24/7 across Delhi NCR.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        title={`Need ${service.title} Deployed Today?`}
        subtitle="Speak directly with our security operations chief for immediate assignment coordinates."
      />
    </>
  );
}

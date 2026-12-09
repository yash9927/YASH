import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Award,
  Users,
  Shield,
  Clock,
  CheckCircle2,
  Phone,
  ArrowRight,
  ShieldAlert,
  Car,
  FileCheck,
  Eye,
  MapPin,
  ChevronRight,
  X,
  Compass
} from 'lucide-react';

import SEO from '../components/SEO';
import Hero from '../components/Hero';
import SectionHeading from '../components/SectionHeading';
import ServiceCard from '../components/ServiceCard';
import PersonnelCard from '../components/PersonnelCard';
import StatsCounter from '../components/StatsCounter';
import ReviewsSlider from '../components/ReviewsSlider';
import BookingForm from '../components/BookingForm';
import CTASection from '../components/CTASection';

import { services } from '../data/services';
import { personnel } from '../data/personnel';
import { areasCovered } from '../data/areas';
import { galleryPhotos } from '../data/gallery';

export default function Home() {
  const [activePhoto, setActivePhoto] = useState(null);

  // Trust Strip Items
  const trustItems = [
    { title: '100% Background Verified Staff', desc: 'Police clearance & weapon permit checks' },
    { title: 'Licensed Armed Gunmen & Veterans', desc: 'Army, BSF & vetted civilian cadre' },
    { title: 'Strict No-Advance Scam Policy', desc: 'Pay only after team inspection on duty' },
    { title: 'Pan-India & Interstate VIP Escort', desc: 'Delhi to Punjab, UP, Rajasthan, Haryana' },
    { title: '24/7 Deployment Availability', desc: 'On-standby reserve units in Delhi NCR' },
    { title: 'Free Security Risk Consultation', desc: 'Direct strategy call with operations chief' }
  ];

  // Why High-Profile Clients Choose Us
  const whyUsCards = [
    {
      title: 'Strict No-Advance Scam Policy',
      desc: "Clients evaluate our team's turnout, grooming and credentials before making commitment payments.",
      icon: ShieldAlert,
      badge: 'Zero Risk'
    },
    {
      title: '2-Hour Rapid Deployment',
      desc: 'Verified bouncers and ex-servicemen PSOs reach your venue in Gurgaon, Noida or Delhi within two hours.',
      icon: Clock,
      badge: '2-Hr Response'
    },
    {
      title: 'Elite Grooming & Professional Conduct',
      desc: 'Sharp dress code, polite communication and proactive conflict resolution.',
      icon: Award,
      badge: 'Executive Calibre'
    },
    {
      title: 'Pan-India Convoy & VIP Escorts',
      desc: 'Farmhouse night security to multi-state VIP escort vehicle convoys.',
      icon: Car,
      badge: 'Interstate Escort'
    }
  ];

  // Our Security Team Highlights
  const teamHighlights = [
    {
      title: 'Rigorous Background Vetting',
      desc: 'Physical evaluation, rigorous background checks, police records clearance, and firearm license verification with local state licensing authorities.',
      icon: FileCheck
    },
    {
      title: 'Tactical & Psychological Sharpness',
      desc: 'Regular tactical drills, counter-surveillance awareness, executive etiquette, and de-escalation training to defuse hostile situations calmly.',
      icon: ShieldCheck
    },
    {
      title: 'Specialized Skillsets',
      desc: 'Celebrity security cordons, large event crowd control, bridal suite safeguarding, and 24/7 farmhouse night protection across North India.',
      icon: Users
    }
  ];

  return (
    <>
      <SEO
        title="Armed PSOs, Ex-Servicemen & Event Bouncers Delhi NCR"
        description="Looking for security in New Delhi? Safe PSO and Bouncer Security Services offers licensed armed PSOs, ex-servicemen, bodyguards and event bouncers across Delhi NCR with 2-hour rapid deployment."
        canonical="/"
      />

      {/* 1. HERO SECTION */}
      <Hero />

      {/* 2. TRUST STRIP */}
      <section className="bg-white border-b border-[#E4E7EC] py-6 sm:py-8 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6 text-center">
            {trustItems.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="p-3 rounded-xl bg-[#F7F8FA] border border-[#E4E7EC] hover:border-[#B8893A]/40 transition-colors flex flex-col justify-center items-center"
              >
                <div className="w-2 h-2 rounded-full bg-[#B8893A] mb-2" />
                <h4 className="font-bold text-xs sm:text-sm text-[#0E1626] leading-snug mb-1">
                  {item.title}
                </h4>
                <p className="text-[11px] text-[#4B5563] leading-tight">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. ABOUT PREVIEW: WHO WE ARE */}
      <section className="py-20 lg:py-24 bg-[#F7F8FA] relative overflow-hidden bg-shield-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FBF6EA] text-[#9C7229] border border-[#B8893A]/30 text-xs font-semibold uppercase tracking-widest">
                <Shield className="w-3.5 h-3.5" />
                <span>Who We Are</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0E1626] tracking-tight leading-tight">
                Bridging the Gap Between Basic Guards &{' '}
                <span className="gold-gradient-text">Elite Personal Protection</span>
              </h2>

              <div className="h-1 w-16 gold-gradient-bg rounded-full" />

              <p className="text-base sm:text-lg text-[#4B5563] leading-relaxed">
                We serve individuals, celebrities, corporate leaders and event organizers across Delhi, Gurgaon, Noida, Ghaziabad and Greater Noida. We bridge the gap between traditional security guards and high-level personal protection.
              </p>

              <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">
                Our team is led by seasoned security experts, with zero-delay execution and strict ethical practices. Whether you require an armed ex-serviceman PSO for high-stakes business transit, a commanding bouncer team for a farmhouse gathering, or dedicated lady bouncers for private family functions, Safe PSO delivers calm authority and unquestioned loyalty.
              </p>

              <div className="pt-2 flex flex-wrap gap-4 items-center">
                <Link
                  to="/about"
                  className="px-6 py-3.5 rounded-xl gold-gradient-bg text-[#0E1626] font-bold text-sm shadow-md hover:brightness-105 transition-all flex items-center gap-2 group"
                >
                  <span>Read Our Full Story</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>

                <a
                  href="tel:+919990266712"
                  className="px-6 py-3.5 rounded-xl border border-[#E4E7EC] hover:border-[#B8893A] bg-white text-[#0E1626] font-semibold text-sm transition-colors flex items-center gap-2"
                >
                  <Phone className="w-4 h-4 text-[#B8893A]" />
                  <span>Direct Operations Line</span>
                </a>
              </div>
            </motion.div>

            {/* Right Visual Card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-5"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-[#B8893A]/30 bg-[#0E1626]">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80"
                  alt="Armed PSO security officer in suit"
                  className="w-full h-[440px] object-cover object-top opacity-90 hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E1626] via-transparent to-transparent" />

                {/* Floating badge inside visual */}
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-[#0E1626]/90 backdrop-blur-md border border-[#B8893A]/40 text-white">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-lg bg-[#B8893A]/20 text-[#D9B96A]">
                      <Award className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-serif font-bold text-sm text-white">Vetted Ex-Servicemen & Armed Cadre</p>
                      <p className="text-xs text-slate-300">100% Legal Arms Permit & Police Verified</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. SERVICES GRID (4 CARDS WITH GOLD PRICE TAG) */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Elite Protection Portfolio"
            title="Comprehensive Security & Bouncer Services"
            subtitle="Transparent daily shift pricing with zero hidden fees. Rapid 2-hour deployment across Delhi NCR."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {services.map((service, idx) => (
              <ServiceCard key={service.id} service={service} index={idx} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#9C7229] hover:text-[#B8893A] transition-colors"
            >
              <span>Explore full service specifications & custom retainers</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. WHY HIGH-PROFILE CLIENTS CHOOSE US */}
      <section className="py-20 lg:py-28 bg-[#F7F8FA] border-y border-[#E4E7EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="The Safe PSO Advantage"
            title="Why High-Profile Clients Choose Us"
            subtitle="Setting the gold standard for executive security, operational discipline, and client protection in Northern India."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {whyUsCards.map((card, idx) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="bg-white rounded-2xl p-7 border border-[#E4E7EC] hover:border-[#B8893A]/50 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-12 h-12 rounded-xl bg-[#FBF6EA] border border-[#B8893A]/30 flex items-center justify-center text-[#B8893A] group-hover:bg-[#B8893A] group-hover:text-white transition-colors">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-slate-100 text-slate-700">
                        {card.badge}
                      </span>
                    </div>

                    <h3 className="font-serif text-lg font-bold text-[#0E1626] mb-2.5 group-hover:text-[#9C7229] transition-colors">
                      {card.title}
                    </h3>

                    <p className="text-sm text-[#4B5563] leading-relaxed">
                      {card.desc}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#E4E7EC] flex items-center text-xs font-semibold text-[#9C7229] group-hover:text-[#B8893A]">
                    <span>Verified Protocol</span>
                    <CheckCircle2 className="w-4 h-4 ml-1.5" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. OUR SECURITY TEAM HIGHLIGHTS */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Elite Personnel Standards"
            title="Our Security Team"
            subtitle="Ex-servicemen PSOs, licensed armed gunmen, robust bouncers, and professional female bouncers ready to protect what matters most."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamHighlights.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="p-8 rounded-2xl bg-[#FBF6EA]/60 border border-[#B8893A]/30 shadow-xs hover:shadow-md transition-all flex flex-col"
                >
                  <div className="w-14 h-14 rounded-2xl bg-[#B8893A] text-white flex items-center justify-center mb-6 shadow-md">
                    <Icon className="w-7 h-7" />
                  </div>

                  <h3 className="font-serif text-xl font-bold text-[#0E1626] mb-3">
                    {item.title}
                  </h3>

                  <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. STATS STRIP ON NAVY */}
      <StatsCounter />

      {/* 8. AVAILABLE PERSONNEL PREVIEW (3 CARDS) */}
      <section className="py-20 lg:py-28 bg-[#F7F8FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Verified Active Officers"
            title="Available Security Personnel"
            subtitle="Inspect actual officer profiles, military credentials, weapon licenses, and deployment track records."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {personnel.slice(0, 3).map((person, idx) => (
              <PersonnelCard key={person.id} person={person} index={idx} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/personnel"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-[#B8893A] text-[#9C7229] hover:bg-[#B8893A] hover:text-white font-bold text-sm transition-all shadow-sm"
            >
              <span>View All Available Personnel & Specialized Squads</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 9. ON-FIELD OPERATIONS GALLERY WITH LIGHTBOX */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Visual Gallery"
            title="On-Field Security Operations"
            subtitle="Real ground operations: VIP executive escorts, luxury wedding cordons, outstation convoys, and gate crowd control."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryPhotos.map((photo, idx) => (
              <motion.div
                key={photo.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                onClick={() => setActivePhoto(photo)}
                className="group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl border border-[#E4E7EC] hover:border-[#B8893A]/50 cursor-pointer h-72"
              >
                <img
                  src={photo.image}
                  alt={photo.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E1626]/90 via-[#0E1626]/30 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

                {/* Info Overlay */}
                <div className="absolute inset-0 p-6 flex flex-col justify-end text-white">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#D9B96A] mb-1">
                    {photo.category} • {photo.location}
                  </span>
                  <h4 className="font-serif text-lg font-bold leading-snug mb-2 group-hover:text-[#D9B96A] transition-colors">
                    {photo.title}
                  </h4>
                  <p className="text-xs text-slate-300 line-clamp-2">
                    {photo.description}
                  </p>

                  <div className="mt-3 flex items-center gap-1.5 text-xs text-[#D9B96A] font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                    <Eye className="w-3.5 h-3.5" />
                    <span>Click to expand image</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {activePhoto && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActivePhoto(null)}
              className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            >
              <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-w-4xl w-full bg-[#0E1626] rounded-2xl overflow-hidden border border-[#B8893A]/40 shadow-2xl"
              >
                <button
                  onClick={() => setActivePhoto(null)}
                  className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/60 text-white hover:bg-black/90 transition-colors"
                  aria-label="Close image preview"
                >
                  <X className="w-5 h-5" />
                </button>

                <img
                  src={activePhoto.image}
                  alt={activePhoto.title}
                  className="w-full max-h-[70vh] object-contain bg-black/40"
                />

                <div className="p-6 text-white bg-[#0E1626]">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs uppercase font-bold text-[#D9B96A]">
                      {activePhoto.category}
                    </span>
                    <span className="text-xs text-slate-400">
                      {activePhoto.location}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-bold mb-2">
                    {activePhoto.title}
                  </h3>
                  <p className="text-sm text-slate-300">
                    {activePhoto.description}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* 10. GOOGLE REVIEWS SLIDER */}
      <section className="py-20 lg:py-28 bg-[#F7F8FA] border-y border-[#E4E7EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Authentic Feedback"
            title="Trusted by 900+ Clients in Delhi NCR"
            subtitle="Read real reviews from warehouse directors, event planners, and private families who rely on Safe PSO."
          />

          <ReviewsSlider />
        </div>
      </section>

      {/* 11. BOOKING SECTION */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <BookingForm />
        </div>
      </section>

      {/* 12. AREAS COVERED */}
      <section className="py-16 sm:py-20 bg-[#F7F8FA] border-t border-[#E4E7EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Strategic Presence"
            title="Key Operational Zones Across Delhi NCR"
            subtitle="Rapid 2-hour response network covering the entire National Capital Region and interstate transit highways."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {areasCovered.map((area, idx) => (
              <motion.div
                key={area.name}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="bg-white rounded-2xl p-6 border border-[#E4E7EC] hover:border-[#B8893A]/40 shadow-xs hover:shadow-md transition-all"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#B8893A]" />
                    <h4 className="font-serif font-bold text-lg text-[#0E1626]">
                      {area.name}
                    </h4>
                  </div>
                  <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                    {area.deploymentTime}
                  </span>
                </div>

                <p className="text-xs font-semibold text-[#9C7229] mb-3">
                  {area.tag}
                </p>

                <ul className="space-y-1.5 text-xs text-[#4B5563]">
                  {area.keyLocations.map((loc, i) => (
                    <li key={i} className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#B8893A]/50"></span>
                      <span>{loc}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 13. FINAL CTA BANNER ON NAVY */}
      <CTASection />
    </>
  );
}

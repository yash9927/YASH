import React from 'react';
import { motion } from 'framer-motion';
import { Target, Eye, ShieldCheck, Users, MapPin, Building2, Briefcase } from 'lucide-react';
import PageHeader from '../components/shared/PageHeader';
import CTASection from '../components/home/CTASection';
import PageTransition from '../components/shared/PageTransition';

export default function About() {
  // Smooth entrance animations
  const fadeUpVariant = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  return (
    <PageTransition>
      <div className="bg-white">
        <PageHeader
          title="About AMPL"
          subtitle="Building Exceptional Management Teams For The Global Market."
        />

        {/* ==================================================== */}
        {/* SECTION 1: Our Story & Reach                         */}
        {/* ==================================================== */}
        <section className="py-20 lg:py-28 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={staggerContainer}
              className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-12 items-center"
            >
              {/* Left Column: The Story */}
              <motion.div variants={fadeUpVariant} className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full border border-gray-100 bg-lightgray px-4 py-1.5 mb-6">
                  <span className="w-2 h-2 rounded-full bg-orange animate-pulse" />
                  <span className="font-heading text-xs font-bold uppercase tracking-widest text-navy">
                    Our Story
                  </span>
                </div>
                <h2 className="font-heading text-4xl sm:text-5xl font-extrabold text-navy mb-8 leading-[1.1] tracking-tight">
                  Established in 2018 as <span className="text-cobalt">Adequate Management Pvt. Ltd.</span>[cite: 1]
                </h2>
                <div className="space-y-6 font-body text-lg text-navy/70 leading-relaxed pr-4">
                  <p>
                    Adequate Management Pvt. Ltd. is a leading company providing reliable services such as Payroll Management, Placement Services, Legal Compliances Management & Contract Manpower for Blue/White Collars, NAPS & Apprenticeship[cite: 1].
                  </p>
                  <p>
                    We provide world-class HR Services and are dedicated to building exceptional management teams for clients to compete in the global market[cite: 1]. We provide the perfect match and solutions for the human resource needs of our clients through long-term client relationships built on experience and teamwork[cite: 1].
                  </p>
                </div>
              </motion.div>

              {/* Right Column: Visual Reach & Locations Grid */}
              <motion.div variants={fadeUpVariant} className="lg:col-span-5 relative">
                <div className="bg-navy rounded-3xl p-8 border-[6px] border-lightgray shadow-2xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-40 h-40 bg-cobalt rounded-full blur-[60px] opacity-50" />

                  <div className="flex items-center gap-4 mb-8 relative z-10">
                    <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center text-white">
                      <MapPin size={28} />
                    </div>
                    <div>
                      <h3 className="font-heading text-2xl font-bold text-white">PAN India</h3>
                      <p className="font-body text-white/60 text-sm">World Class HR Services[cite: 1]</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 relative z-10">
                    {[
                      'Bangalore', 'Indore / Pithampur',
                      'Bhiwadi', 'Sanand / Gandhidham',
                      'Faridabad', 'Ghaziabad / Noida',
                      'Haridwar', 'Kala Amb'
                    ].map((loc, idx) => (
                      <div key={idx} className="bg-white/5 border border-white/10 rounded-xl p-3 flex items-center gap-2 text-white">
                        <div className="w-1.5 h-1.5 rounded-full bg-orange" />
                        <span className="font-body text-xs font-semibold">{loc}[cite: 1]</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* ==================================================== */}
        {/* SECTION 2: The Foundation (Bento Box Architecture)   */}
        {/* ==================================================== */}
        <section className="py-20 lg:py-28 bg-lightgray">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="font-heading text-4xl sm:text-5xl font-extrabold text-navy">
                Our Foundation
              </h2>
            </div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              variants={staggerContainer}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6"
            >
              {/* Mission (Tall Card) */}
              <motion.div variants={fadeUpVariant} className="lg:col-span-5 bg-white rounded-3xl p-8 lg:p-10 border border-gray-100 shadow-lg shadow-navy/5 flex flex-col group hover:-translate-y-1 transition-transform duration-300">
                <div className="w-16 h-16 rounded-2xl bg-orange/10 flex items-center justify-center mb-8 group-hover:bg-orange transition-colors duration-300">
                  <Target className="text-orange group-hover:text-white transition-colors duration-300" size={32} strokeWidth={2} />
                </div>
                <h3 className="font-heading text-3xl font-bold text-navy mb-4">Our Mission</h3>
                <p className="font-body text-navy/70 leading-relaxed text-lg">
                  The Adequate Management Pvt. Ltd. strives to achieve success through delivery integrity and services quality[cite: 1].
                </p>
                <div className="mt-6 pt-6 border-t border-gray-100">
                  <p className="font-body text-navy/70 leading-relaxed">
                    Our mission is to provide a truly consultative and value-added service that allows our clients to achieve their strategic staffing need and supports our candidates in meeting their career goals[cite: 1].
                  </p>
                </div>
              </motion.div>

              {/* Vision (Wide Card) */}
              <motion.div variants={fadeUpVariant} className="lg:col-span-7 bg-navy rounded-3xl p-8 lg:p-10 border border-navy shadow-2xl overflow-hidden relative group hover:-translate-y-1 transition-transform duration-300">
                <div className="absolute top-0 right-0 w-64 h-64 bg-cobalt rounded-full blur-[80px] opacity-30" />
                <div className="relative z-10">
                  <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300">
                    <Eye className="text-sky" size={32} strokeWidth={2} />
                  </div>
                  <h3 className="font-heading text-3xl font-bold text-white mb-4">Our Vision</h3>
                  <p className="font-body text-white/80 leading-relaxed text-lg mb-4">
                    The vision of AMPL Employment is to become one of the most trusted and credible resources through providing our clients services and opportunities to individual employee development and work unit effectiveness[cite: 1].
                  </p>
                  <p className="font-body text-white/60 leading-relaxed">
                    We are committed to building an exceptional management team for the clients to compete in the global market[cite: 1].
                  </p>
                </div>
              </motion.div>

              {/* Quality Policy */}
              <motion.div variants={fadeUpVariant} className="lg:col-span-7 bg-white rounded-3xl p-8 lg:p-10 border border-gray-100 shadow-lg shadow-navy/5 group hover:-translate-y-1 transition-transform duration-300">
                <div className="w-14 h-14 rounded-2xl bg-cobalt/10 flex items-center justify-center mb-6 group-hover:bg-cobalt transition-colors duration-300">
                  <ShieldCheck className="text-cobalt group-hover:text-white transition-colors duration-300" size={28} strokeWidth={2} />
                </div>
                <h3 className="font-heading text-2xl font-bold text-navy mb-4">Quality Policy</h3>
                <p className="font-body text-navy/70 leading-relaxed">
                  Adequate Management Pvt. Ltd. is committed to our customers to provide best professional services in the realm of Placement, Contractual manpower (Blue-Collar & White Collar) and management consultancy services[cite: 1]. This is executed in compliance of our integrity, sincerity, and professional competence with continual improvement towards our quality management system[cite: 1].
                </p>
              </motion.div>

              {/* Our Team */}
              <motion.div variants={fadeUpVariant} className="lg:col-span-5 bg-orange rounded-3xl p-8 lg:p-10 border border-orange shadow-xl shadow-orange/20 text-white relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
                <div className="absolute -bottom-10 -right-10 text-white/10 group-hover:scale-110 transition-transform duration-500">
                  <Users size={180} />
                </div>
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center mb-6">
                    <Users className="text-white" size={28} strokeWidth={2} />
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-white mb-4">Our Team</h3>
                  <p className="font-body text-white/90 leading-relaxed mb-4">
                    A team, in which every individual knows his responsibilities, has high spirits to execute a positive attitude[cite: 1].
                  </p>
                  <p className="font-body text-white/80 leading-relaxed font-medium">
                    Finally, its team work that bears the fruit, pays the benefits[cite: 1]. Every member is talented, dedicated to his responsibilities, and ready to serve with a smile[cite: 1].
                  </p>
                </div>
              </motion.div>

            </motion.div>
          </div>
        </section>

        {/* ==================================================== */}
        {/* CTA Section                                          */}
        {/* ==================================================== */}
        <CTASection />
      </div>
    </PageTransition>
  );
}
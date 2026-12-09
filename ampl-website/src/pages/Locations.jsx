import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Building, ChevronRight } from 'lucide-react';
import PageHeader from '../components/shared/PageHeader';
import CTASection from '../components/home/CTASection';
import PageTransition from '../components/shared/PageTransition';

export default function Locations() {
  // Authentic Locations strictly from AMPL Company Profile PDF
  const branchLocations = [
    { city: 'Bangalore', state: 'Karnataka' },
    { city: 'Indore / Pithampur', state: 'Madhya Pradesh' },
    { city: 'Bhiwadi', state: 'Rajasthan' },
    { city: 'Sanand / Gandhidham', state: 'Gujarat' },
    { city: 'Faridabad', state: 'Haryana' },
    { city: 'Noida / Greater Noida', state: 'Uttar Pradesh' },
    { city: 'Haridwar', state: 'Uttarakhand' },
    { city: 'Kala Amb', state: 'Himachal Pradesh' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <PageTransition>
      <div className="bg-lightgray">
        <PageHeader
          title="Our Locations"
          subtitle="Delivering world-class HR services on a PAN India basis[cite: 1]."
        />

        <section className="py-20 lg:py-28 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            {/* Header Content */}
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="font-heading text-4xl sm:text-5xl font-extrabold text-navy mb-6">
                A Strong <span className="text-orange">National Network</span>
              </h2>
              <p className="font-body text-navy/70 text-lg leading-relaxed">
                Adequate Management Pvt. Ltd. provides world-class HR Services at various locations across the country, ensuring seamless deployment, payroll, and compliance execution for our corporate clients[cite: 1].
              </p>
            </div>

            {/* Premium Highlight Card for Head Office */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6 }}
              className="bg-navy rounded-[2.5rem] p-8 sm:p-12 mb-16 shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 border-[6px] border-lightgray"
            >
              {/* Decorative Glow */}
              <div className="absolute -top-20 -left-20 w-64 h-64 bg-cobalt rounded-full blur-[80px] opacity-40 pointer-events-none" />

              <div className="relative z-10 flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
                <div className="w-20 h-20 rounded-2xl bg-white/10 flex items-center justify-center shrink-0 border border-white/20">
                  <Building className="text-white" size={40} strokeWidth={1.5} />
                </div>
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full bg-orange/20 px-3 py-1 mb-3">
                    <span className="font-heading text-[10px] font-bold uppercase tracking-widest text-orange">
                      Corporate Head Office[cite: 1]
                    </span>
                  </div>
                  <h3 className="font-heading text-3xl font-bold text-white mb-2">
                    Ghaziabad, Uttar Pradesh
                  </h3>
                  <p className="font-body text-white/60 font-medium">
                    304, Satyam Ansal Building, R D C, Raj Nagar, Ghaziabad (UP)[cite: 1]
                  </p>
                </div>
              </div>

              <div className="relative z-10 hidden lg:flex items-center gap-2 text-orange font-body font-bold text-sm tracking-widest uppercase">
                <span>Central Operations</span>
                <ChevronRight size={18} />
              </div>
            </motion.div>

            {/* Branch Locations Grid */}
            <div className="mb-8">
              <h3 className="font-heading text-2xl font-bold text-navy mb-8 text-center md:text-left">
                Regional Presence[cite: 1]
              </h3>
            </div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {branchLocations.map((loc, idx) => (
                <motion.div
                  key={idx}
                  variants={cardVariants}
                  whileHover={{ y: -6, backgroundColor: '#13294B', color: '#ffffff' }}
                  className="bg-lightgray/50 rounded-3xl p-6 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 group cursor-default text-navy"
                >
                  <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center mb-5 group-hover:bg-white/10 transition-colors shadow-sm">
                    <MapPin className="text-cobalt group-hover:text-orange transition-colors" size={24} strokeWidth={1.5} />
                  </div>
                  <h3 className="font-heading text-xl font-bold mb-1">
                    {loc.city}[cite: 1]
                  </h3>
                  <p className="font-body text-sm font-semibold opacity-60">
                    {loc.state}[cite: 1]
                  </p>
                </motion.div>
              ))}
            </motion.div>

          </div>
        </section>

        <CTASection />
      </div>
    </PageTransition>
  );
}
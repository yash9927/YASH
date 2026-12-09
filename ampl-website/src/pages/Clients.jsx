import React from 'react';
import { motion } from 'framer-motion';
import { Building2, CheckCircle2 } from 'lucide-react';
import PageHeader from '../components/shared/PageHeader';
import CTASection from '../components/home/CTASection';
import PageTransition from '../components/shared/PageTransition';

export default function Clients() {
  // Authentic Client List strictly from AMPL Company Profile PDF
  const authenticClients = [
    { name: 'Motherson Sumi Systems Ltd.', location: 'Sanand / Pithampur / Gandhidham / Pathredi / Hariyana / Mandal Ahmedabad' },
    { name: 'Yazaki India Pvt. Ltd.', location: 'Bangalore / Bhiwadi' },
    { name: 'Oswal Die Casting Pvt. Ltd.', location: 'Faridabad' },
    { name: 'Elin Electronics India Ltd.', location: 'Ghaziabad' },
    { name: 'Mita India Ltd.', location: 'Ghaziabad' },
    { name: 'River Engineering Pvt. Ltd.', location: 'Greater Noida' },
    { name: 'Ashwath Infratech Pvt. Ltd.', location: 'Delhi / Noida / Ghaziabad / Karnal / Faridabad / M.P' },
    { name: 'Big Basket', location: 'Noida' },
    { name: 'Samtiyo Tech India Pvt. Ltd.', location: 'Noida' },
    { name: 'Sheela Foam', location: 'Kala Amb Himachal' },
    { name: 'Paramount Group of Companies', location: 'Haridwar' },
    { name: 'Sriram Piston India Pvt. Ltd.', location: 'Bhiwadi Rajasthan' },
    { name: 'Hitech Gears Ltd.', location: 'Bhiwadi Rajasthan' },
    { name: 'Motherson Sumi Wiring India Ltd.', location: 'Hariyana / Mandal Ahmedabad' },
    { name: 'Polybond India Pvt. Ltd.', location: 'Devas Madhya Pradesh' }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <PageTransition>
      <div className="bg-lightgray">
        <PageHeader
          title="Our Clients"
          subtitle="Trusted by leading enterprises and organizations across industries[cite: 1]."
        />

        <section className="py-20 lg:py-28 bg-white overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            <div className="text-center max-w-4xl mx-auto mb-16">
              <div className="inline-flex items-center gap-2 rounded-full border border-gray-100 bg-lightgray px-4 py-1.5 mb-6">
                <span className="w-2 h-2 rounded-full bg-orange animate-pulse" />
                <span className="font-heading text-xs font-bold uppercase tracking-widest text-navy">
                  Corporate Network
                </span>
              </div>
              <h2 className="font-heading text-4xl sm:text-5xl font-extrabold text-navy mb-6 leading-tight">
                Partnerships Built on <span className="text-cobalt">Trust</span>
              </h2>
              <p className="font-body text-gray-600 text-lg leading-relaxed mb-8">
                At Adequate Management Pvt. Ltd., our search for excellence will never die[cite: 1]. We are proud to have fostered long-term relationships and a sustained growth record with some of the most respected organizations in India[cite: 1].
              </p>

              <div className="inline-flex items-center gap-3 bg-navy py-3 px-6 rounded-2xl shadow-xl shadow-navy/10">
                <CheckCircle2 className="text-orange" size={24} />
                <span className="font-heading font-bold text-white tracking-wide">
                  20+ Active Enterprise Clients[cite: 1]
                </span>
              </div>
            </div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {authenticClients.map((client, idx) => (
                <motion.div
                  key={idx}
                  variants={cardVariants}
                  whileHover={{ y: -6, transition: { type: 'spring', stiffness: 300 } }}
                  className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-2xl hover:shadow-navy/5 transition-all duration-300 flex flex-col gap-4 group relative overflow-hidden z-10"
                >
                  {/* Subtle hover gradient background */}
                  <div className="absolute inset-0 bg-gradient-to-br from-lightgray/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />

                  <div className="w-12 h-12 rounded-xl bg-sky/10 flex items-center justify-center group-hover:bg-cobalt group-hover:scale-110 transition-all duration-300">
                    <Building2 className="text-sky group-hover:text-white transition-colors" size={24} strokeWidth={1.5} />
                  </div>

                  <div>
                    <h3 className="font-heading text-lg font-bold text-navy mb-2 leading-snug">
                      {client.name}[cite: 1]
                    </h3>
                    <div className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-orange mt-1.5 shrink-0" />
                      <p className="font-body text-xs font-semibold text-gray-500 leading-relaxed uppercase tracking-wider">
                        {client.location}[cite: 1]
                      </p>
                    </div>
                  </div>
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
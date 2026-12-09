import React from 'react';
import { motion } from 'framer-motion';
import { Calculator, Briefcase, Scale, Users, GraduationCap } from 'lucide-react';

export default function ServicesGrid() {
  // Authentic services strictly derived from "Company Profile-AMPL (1) (1).pdf"
  const services = [
    {
      id: 's1',
      title: 'Payroll Management',
      icon: Calculator,
      description: 'End-to-end processing and flawless management of corporate payroll systems.',
      color: 'text-cobalt',
      bg: 'bg-cobalt',
      colSpan: 'lg:col-span-4'
    },
    {
      id: 's2',
      title: 'Placement Services',
      icon: Briefcase,
      description: 'Strategic staffing solutions matching top-tier talent with industry leaders.',
      color: 'text-orange',
      bg: 'bg-orange',
      colSpan: 'lg:col-span-4'
    },
    {
      id: 's3',
      title: 'Legal Compliances',
      icon: Scale,
      description: 'Strict adherence to statutory compliances and labor laws for risk-free operations.',
      color: 'text-sky',
      bg: 'bg-sky',
      colSpan: 'lg:col-span-4'
    },
    {
      id: 's4',
      title: 'Contract Manpower',
      icon: Users,
      description: 'Reliable Blue Collar & White Collar workforce deployment tailored to your operational scale.',
      color: 'text-navy',
      bg: 'bg-navy',
      colSpan: 'lg:col-span-6'
    },
    {
      id: 's5',
      title: 'NAPS & Apprenticeship',
      icon: GraduationCap,
      description: 'Facilitating apprenticeship programs to build skilled, future-ready workforces.',
      color: 'text-cobalt',
      bg: 'bg-cobalt',
      colSpan: 'lg:col-span-6'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <section className="py-24 bg-lightgray overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-orange font-heading font-bold text-sm tracking-widest uppercase mb-4 flex items-center gap-2"
            >
              <span className="w-8 h-0.5 bg-orange rounded-full" />
              What We Do
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-heading text-4xl sm:text-5xl font-extrabold text-navy leading-tight"
            >
              World-Class <span className="text-cobalt">HR Services</span>
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="font-body text-navy/70 text-lg max-w-md"
          >
            Delivering comprehensive solutions from bottom to top management across PAN India locations.
          </motion.p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6"
        >
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.id}
                variants={cardVariants}
                whileHover={{ y: -6, transition: { type: 'spring', stiffness: 300 } }}
                className={`${service.colSpan} group relative bg-white rounded-3xl p-8 md:p-10 shadow-lg shadow-navy/5 border border-gray-100 overflow-hidden flex flex-col justify-between`}
              >
                {/* Decorative background accent on hover */}
                <div className={`absolute -right-12 -top-12 w-32 h-32 rounded-full ${service.bg} opacity-0 group-hover:opacity-5 transition-opacity duration-500 blur-2xl`} />

                <div>
                  <div className={`w-14 h-14 rounded-2xl bg-lightgray flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 ${service.color}`}>
                    <Icon size={28} strokeWidth={2} />
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-navy mb-4">
                    {service.title}
                  </h3>
                  <p className="font-body text-navy/60 leading-relaxed font-medium">
                    {service.description}
                  </p>
                </div>

                {/* Subtle visual indicator at the bottom */}
                <div className="mt-8 flex items-center text-sm font-bold text-navy/30 group-hover:text-orange transition-colors">
                  <span>Explore Service</span>
                  <svg className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
import { motion } from 'framer-motion';
import { Target, ShieldCheck, Users, CheckCircle2 } from 'lucide-react';
// Assuming companyInfo and AnimatedCounter are correctly implemented in your project
import companyInfo from '../../data/companyInfo';
import AnimatedCounter from '../shared/AnimatedCounter';

export default function AboutSnapshot() {
  // Authentic stats based on AMPL's profile
  const stats = [
    { value: '2018', label: 'Established' },
    { value: '8+', label: 'States Covered' },
    { value: '20+', label: 'Enterprise Clients' },
    { value: '100%', label: 'Compliance' },
  ];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <section className="py-24 bg-lightgray overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center"
        >

          {/* ==================================================== */}
          {/* LEFT COLUMN: Core About Content (Cols 1-5)           */}
          {/* ==================================================== */}
          <div className="lg:col-span-5">
            <motion.div variants={itemVariants} className="mb-6 flex">
              <div className="inline-flex items-center gap-2 rounded-full bg-cobalt/10 px-4 py-1.5">
                <ShieldCheck size={16} className="text-cobalt" />
                <span className="font-heading text-xs font-bold uppercase tracking-widest text-cobalt">
                  About AMPL
                </span>
              </div>
            </motion.div>

            <motion.h2
              variants={itemVariants}
              className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy mb-6 leading-[1.15] tracking-tight"
            >
              A Trusted Manpower Partner Since 2018
            </motion.h2>

            <motion.p
              variants={itemVariants}
              className="font-body text-navy/70 text-lg leading-relaxed mb-10"
            >
              Adequate Management Pvt. Ltd. is dedicated to building exceptional management teams for our clients to compete in the global market. We provide flawless solutions for Payroll, Legal Compliance, and Placement services across India.
            </motion.p>

            {/* Stats Grid */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-2 gap-x-8 gap-y-10 border-t border-gray-200/60 pt-10"
            >
              {stats.map((stat, idx) => (
                <div key={idx} className="relative">
                  {/* Decorative line */}
                  <div className="absolute -top-10 left-0 w-8 h-1 bg-orange rounded-full" />
                  <div className="font-heading text-3xl font-extrabold text-navy">
                    {/* Fallback text just in case AnimatedCounter doesn't render immediately */}
                    <AnimatedCounter value={stat.value} label={stat.label} />
                  </div>
                  <p className="font-body text-sm font-semibold text-navy/60 mt-1 uppercase tracking-wide">
                    {stat.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* ==================================================== */}
          {/* RIGHT COLUMN: Bento Box Features UI (Cols 6-12)      */}
          {/* ==================================================== */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 h-full">

              {/* Mission & Vision Card (Tall Left) */}
              <motion.div
                variants={itemVariants}
                className="bg-navy rounded-3xl p-8 flex flex-col justify-between shadow-2xl shadow-navy/20 sm:row-span-2 group hover:-translate-y-1 transition-transform duration-300"
              >
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Target size={28} strokeWidth={2} />
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-white mb-4">Our Vision</h3>
                  <p className="font-body text-white/70 leading-relaxed">
                    To become the most trusted resource by providing the perfect match for human resource needs through long-term client relationships built on experience and teamwork.
                  </p>
                </div>

                <div className="mt-12 space-y-3">
                  {['Motivational Training', 'Team Building', 'Time Management'].map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <CheckCircle2 size={18} className="text-orange" />
                      <span className="font-body text-sm font-medium text-white/90">{item}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Quality Policy Card (Top Right) */}
              <motion.div
                variants={itemVariants}
                className="bg-white rounded-3xl p-8 border border-gray-100 shadow-xl shadow-navy/5 group hover:-translate-y-1 transition-transform duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-cobalt/10 flex items-center justify-center text-cobalt mb-5 group-hover:bg-cobalt group-hover:text-white transition-colors duration-300">
                  <ShieldCheck size={24} strokeWidth={2} />
                </div>
                <h3 className="font-heading text-xl font-bold text-navy mb-3">Quality Policy</h3>
                <p className="font-body text-navy/60 text-sm leading-relaxed">
                  Committed to delivering integrity and service quality. Continual improvement towards a flawless quality management system.
                </p>
              </motion.div>

              {/* Our Team Card (Bottom Right) */}
              <motion.div
                variants={itemVariants}
                className="bg-orange rounded-3xl p-8 shadow-xl shadow-orange/20 text-white group hover:-translate-y-1 transition-transform duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center text-white mb-5 group-hover:scale-110 transition-transform duration-300">
                  <Users size={24} strokeWidth={2} />
                </div>
                <h3 className="font-heading text-xl font-bold text-white mb-3">Dedicated Team</h3>
                <p className="font-body text-white/90 text-sm leading-relaxed">
                  Every individual knows their responsibilities. High spirits, positive attitude, and teamwork that bears fruit.
                </p>
              </motion.div>

            </div>
          </div>

        </motion.div>
      </div>
    </section>
  );
}
import React from 'react';
import { motion } from 'framer-motion';
import { Handshake, RefreshCcw, ShieldCheck, Smile } from 'lucide-react';

export default function WhyUs() {
  // Content strictly derived from "Company Profile-AMPL (1) (1).pdf"
  const reasons = [
    {
      title: "Long-Lasting Relationships",
      icon: Handshake,
      description: "We never consider our business on a single deal basis; our objective is a sustained growth record.",
      color: "text-cobalt",
      bg: "bg-cobalt/10"
    },
    {
      title: "Post-Deployment Support",
      icon: RefreshCcw,
      description: "Continuous follow-ups are always made as part of our continuing commitment to our clients.",
      color: "text-orange",
      bg: "bg-orange/10"
    },
    {
      title: "Integrity & Compliance",
      icon: ShieldCheck,
      description: "Delivering services in strict compliance with professional competence and sincerity.",
      color: "text-sky",
      bg: "bg-sky/10"
    },
    {
      title: "Dedicated Team",
      icon: Smile,
      description: "High-spirited individuals who know their responsibilities and are ready to serve with a smile.",
      color: "text-navy",
      bg: "bg-navy/10"
    }
  ];

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 rounded-full border border-gray-100 bg-lightgray px-4 py-1.5 mb-6"
          >
            <span className="h-2 w-2 rounded-full bg-orange animate-pulse" />
            <span className="font-heading text-xs font-bold uppercase tracking-widest text-navy">
              Why Choose AMPL
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-heading text-4xl sm:text-5xl font-extrabold text-navy tracking-tight leading-tight"
          >
            Built on Trust and <br className="hidden sm:block" />
            <span className="text-cobalt">Sustained Growth</span>
          </motion.h2>
        </div>

        {/* Features Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
          }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8"
        >
          {reasons.map((reason, idx) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={idx}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
                }}
                whileHover={{ y: -8, transition: { type: "spring", stiffness: 300 } }}
                className="group relative bg-lightgray/50 rounded-3xl p-8 transition-all duration-300 hover:bg-white hover:shadow-2xl hover:shadow-navy/5 border border-transparent hover:border-gray-100 flex flex-col items-center text-center z-10"
              >
                {/* Background Hover Decoration */}
                <div className="absolute inset-0 bg-gradient-to-b from-white to-transparent opacity-0 group-hover:opacity-100 rounded-3xl transition-opacity duration-300 -z-10" />

                <div className={`w-16 h-16 rounded-2xl ${reason.bg} ${reason.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon size={32} strokeWidth={2} />
                </div>

                <h3 className="font-heading text-xl font-bold text-navy mb-4">
                  {reason.title}
                </h3>

                <p className="font-body text-navy/70 leading-relaxed text-sm font-medium">
                  {reason.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
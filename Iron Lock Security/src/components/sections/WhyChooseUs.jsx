import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const WhyChooseUs = () => {
  const reasons = [
    { title: "Reliable Services", desc: "Consistent and dependable security deployment you can trust 24/7." },
    { title: "Professional Team", desc: "Rigorous vetting and training processes for all personnel." },
    { title: "Customized Solutions", desc: "Tailored security and manpower strategies for your specific industry." },
    { title: "Trained Personnel", desc: "Equipped to handle access control, surveillance, and event security." },
    { title: "Integrity & Discipline", desc: "Our foundational values ensuring a calm and authoritative presence." },
    { title: "Dual Expertise", desc: "Seamless integration of both security forces and skilled facility manpower." }
  ];

  return (
    <section className="py-20 md:py-32 bg-brand-dark text-white overflow-hidden relative">
      {/* Decorative dark background element */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-navy/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
      
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          
          <div className="w-full lg:w-1/3">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 mb-6"
            >
              <span className="w-8 h-[2px] bg-brand-accent"></span>
              <span className="text-sm font-bold tracking-[0.2em] text-white/70 uppercase">Our Value</span>
            </motion.div>
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-[36px] md:text-[48px] font-extrabold leading-[1.1] tracking-tight mb-8"
            >
              Why Choose<br/>Iron Lock.
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-lg text-brand-light/70 leading-relaxed"
            >
              We provide an uncompromising standard of service. Our commitment to integrity and operational excellence ensures your organization functions smoothly and safely.
            </motion.p>
          </div>

          <div className="w-full lg:w-2/3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12">
              {reasons.map((reason, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * idx, duration: 0.5 }}
                  className="flex items-start gap-5"
                >
                  <div className="shrink-0 mt-1">
                    <CheckCircle2 className="w-6 h-6 text-brand-accent" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 text-white">{reason.title}</h3>
                    <p className="text-brand-light/60 leading-relaxed font-medium">
                      {reason.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;

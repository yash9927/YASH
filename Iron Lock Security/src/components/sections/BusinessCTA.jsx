import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PhoneCall } from 'lucide-react';
import { contactInfo } from '../../data/siteData';
import ctaBg from '../../assets/banner-3.png';

const BusinessCTA = () => {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden bg-[#081426]">
      {/* Background Image with strong overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={ctaBg}
          alt="Iron Lock Professional Team"
          className="w-full h-full object-cover opacity-20 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#081426] via-[#081426]/90 to-[#081426]/60" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-4xl md:text-5xl lg:text-[3.5rem] font-extrabold text-white leading-[1.1] mb-6 md:mb-8 tracking-tight">
            Ready to secure your <br className="hidden md:block" />
            operations with <span className="text-[#169DD7]">Iron Lock?</span>
          </h2>

          <p className="text-base md:text-lg text-white/70 font-medium mb-10 max-w-2xl mx-auto leading-relaxed">
            Discuss your security and manpower requirements with our experts today. We provide immediate deployment and customized planning.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/contact"
              className="w-full sm:w-auto h-14 px-8 bg-[#169DD7] text-white rounded-xl font-bold text-[15px] flex items-center justify-center hover:bg-[#0E8CC5] transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              Request a Consultation
            </Link>

            <a
              href={`tel:${contactInfo.phone}`}
              className="w-full sm:w-auto h-14 px-8 bg-transparent border-2 border-white/20 text-white rounded-xl font-bold text-[15px] flex items-center justify-center gap-3 hover:bg-white/10 transition-all"
            >
              <PhoneCall className="w-5 h-5" />
              {contactInfo.phone}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default BusinessCTA;
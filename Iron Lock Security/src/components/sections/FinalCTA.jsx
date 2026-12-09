import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, ArrowRight } from 'lucide-react';
import { contactInfo } from '../../data/siteData';

const FinalCTA = () => {
  return (
    <section className="py-20 md:py-28 bg-[#F3FAFD]">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="bg-white rounded-[2rem] p-8 md:p-14 lg:p-16 shadow-2xl shadow-gray-200/50 border border-gray-100"
        >
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">

            {/* Left: Statement (lg:col-span-7) */}
            <div className="lg:col-span-7 w-full">
              <h2 className="text-3xl md:text-[2.5rem] lg:text-[3rem] font-extrabold leading-[1.15] tracking-tight text-[#081426] mb-5">
                Protect your assets with <br className="hidden md:block" />
                <span className="text-[#169DD7]">industry leaders.</span>
              </h2>
              <p className="text-base md:text-lg text-gray-500 font-medium max-w-lg leading-relaxed">
                Contact us today for a comprehensive risk assessment and customized deployment strategy.
              </p>
            </div>

            {/* Right: Actions (lg:col-span-5) */}
            <div className="lg:col-span-5 w-full flex flex-col sm:flex-row lg:flex-col gap-4 lg:items-end justify-center shrink-0">
              <Link
                to="/contact"
                className="group h-14 md:h-16 px-8 bg-[#081426] text-white rounded-xl font-bold text-[15px] flex items-center justify-center gap-3 hover:bg-[#169DD7] transition-all hover:shadow-lg w-full lg:w-auto"
              >
                Get Started Now
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>

              <a
                href={`mailto:${contactInfo.email}`}
                className="h-14 md:h-16 px-8 bg-gray-50 text-[#081426] rounded-xl font-bold text-[15px] flex items-center justify-center gap-3 hover:bg-white border border-gray-200 hover:border-[#169DD7] transition-all w-full lg:w-auto"
              >
                <Mail className="w-5 h-5 text-[#169DD7]" />
                Email Our Team
              </a>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FinalCTA;
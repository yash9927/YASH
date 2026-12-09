import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Building2,
  Users,
  BriefcaseBusiness,
  UserRoundCheck,
} from "lucide-react";

import heroImage from "../../assets/banner-1.png";

const heroServices = [
  {
    title: "Security Guard Services",
    subtitle: "Professional protection",
    icon: ShieldCheck,
  },
  {
    title: "Commercial Security",
    subtitle: "Business & property security",
    icon: Building2,
  },
  {
    title: "Industrial Manpower",
    subtitle: "Reliable workforce solutions",
    icon: Users,
  },
  {
    title: "Commercial Manpower",
    subtitle: "Staffing for business operations",
    icon: BriefcaseBusiness,
  },
];

const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-white pt-24 lg:pt-28 pb-12 lg:pb-16">
      {/* Background Subtle Grid Pattern */}
      <style>{`
        .bg-grid-pattern {
          background-image: linear-gradient(to right, #08142608 1px, transparent 1px),
                            linear-gradient(to bottom, #08142608 1px, transparent 1px);
          background-size: 36px 36px;
        }
      `}</style>
      <div className="absolute inset-0 bg-grid-pattern z-0" />

      {/* Ambient Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-[#169DD7]/5 rounded-full blur-[100px] z-0 pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-[#081426]/5 rounded-full blur-[100px] z-0 pointer-events-none" />

      {/* Responsive Centered Container */}
      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* --- LEFT CONTENT (lg:col-span-7) --- */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="show"
            className="lg:col-span-7 pt-4 lg:pt-0"
          >
            {/* Badge */}
            <motion.div
              variants={fadeUp}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-white border border-gray-200 shadow-sm rounded-full mb-6"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#169DD7] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#169DD7]"></span>
              </span>
              <span className="text-[11px] font-bold tracking-wider uppercase text-gray-700">
                Security & Manpower Solutions
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              variants={fadeUp}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-bold leading-[1.08] text-gray-900 mb-6 tracking-tight"
            >
              Security You Can <br />
              <span className="text-[#169DD7]">Trust.</span> Manpower <br />
              That <span className="text-[#169DD7]">Delivers.</span>
            </motion.h1>

            {/* Subtext */}
            <motion.p
              variants={fadeUp}
              className="text-base sm:text-lg md:text-xl text-gray-500 mb-8 max-w-xl leading-relaxed"
            >
              Reliable, professional, and customized security and manpower
              solutions designed to meet the evolving needs of businesses,
              industries, and organizations.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={fadeUp}
              className="flex flex-col sm:flex-row gap-4 mb-10 sm:mb-12"
            >
              <a
                href="#security-services"
                className="w-full sm:w-auto group px-7 py-3.5 bg-[#169DD7] text-white font-semibold rounded-lg hover:bg-[#0E8CC5] transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-2"
              >
                Explore Services
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1.5 transition-transform duration-300" />
              </a>

              <Link
                to="/contact"
                className="w-full sm:w-auto group px-7 py-3.5 bg-white border border-gray-200 text-gray-900 font-semibold rounded-lg hover:bg-gray-50 transition-all duration-300 flex items-center justify-center gap-2 shadow-sm"
              >
                Contact Us
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </motion.div>

            {/* Divider */}
            <motion.div
              variants={fadeUp}
              className="h-px w-full max-w-xl bg-gradient-to-r from-gray-200 to-transparent mb-6"
            />

            {/* Stats Grid */}
            <motion.div
              variants={fadeUp}
              className="grid grid-cols-3 gap-6 max-w-xl"
            >
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-[#081426] mb-0.5">
                  1K+
                </div>
                <div className="text-xs font-bold uppercase tracking-wider text-gray-400">
                  Total Clients
                </div>
              </div>

              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-[#081426] mb-0.5">
                  1.1K
                </div>
                <div className="text-xs font-bold uppercase tracking-wider text-gray-400">
                  Happy Clients
                </div>
              </div>

              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-[#081426] mb-0.5">
                  21+
                </div>
                <div className="text-xs font-bold uppercase tracking-wider text-gray-400">
                  Expert Staff
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* --- RIGHT VISUAL (lg:col-span-5) --- */}
          <motion.div
            initial={{ opacity: 0, x: 40, scale: 0.98 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="lg:col-span-5 relative w-full"
          >
            {/* Dark Premium Card */}
            <div className="relative overflow-hidden rounded-2xl bg-[#071A30] shadow-2xl border border-gray-800 p-6 sm:p-7">
              <img
                src={heroImage}
                alt="Iron Lock Security and Manpower Services"
                className="absolute inset-0 h-full w-full object-cover opacity-20 pointer-events-none"
              />

              <div className="absolute inset-0 bg-gradient-to-br from-[#061426]/95 via-[#0A3155]/90 to-[#117BAC]/80 pointer-events-none" />

              <div className="relative z-10 flex flex-col">
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/15 bg-white/10 shadow-inner">
                    <ShieldCheck className="h-6 w-6 text-white" />
                  </div>

                  <div className="text-right">
                    <div className="text-[10px] font-bold uppercase tracking-widest text-white/50">
                      Iron Lock
                    </div>
                    <div className="text-xs font-bold text-white">
                      Security & Manpower
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-2.5">
                  {heroServices.map((service) => {
                    const Icon = service.icon;
                    return (
                      <div
                        key={service.title}
                        className="
                          group flex min-h-[54px] w-full items-center justify-between
                          rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5
                          backdrop-blur-md transition-all hover:bg-white/10
                        "
                      >
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 shrink-0">
                            <Icon className="h-4.5 w-4.5 text-[#45C4F4]" />
                          </div>

                          <div>
                            <div className="text-xs font-bold text-white">
                              {service.title}
                            </div>
                            <div className="text-[10px] text-white/60">
                              {service.subtitle}
                            </div>
                          </div>
                        </div>
                        <ArrowRight className="h-3.5 w-3.5 text-white/40 group-hover:text-white group-hover:translate-x-1 transition-all duration-200 shrink-0 ml-2" />
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Floating Stat Badge */}
            <motion.div
              animate={{ y: [-6, 6, -6] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-6 -left-6 hidden md:flex items-center gap-3 rounded-xl border border-gray-100 bg-white/95 backdrop-blur-md p-3.5 shadow-xl"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#EDF8FC]">
                <UserRoundCheck className="h-5 w-5 text-[#169DD7]" />
              </div>
              <div>
                <div className="text-lg font-bold leading-tight text-gray-900">
                  1K+
                </div>
                <div className="text-[9px] font-bold uppercase tracking-wider text-gray-400">
                  Total Clients
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
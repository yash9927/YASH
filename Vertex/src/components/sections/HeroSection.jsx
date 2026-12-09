import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Factory,
  Building2,
  Package,
  BriefcaseBusiness,
  Settings,
} from "lucide-react";

// Image used for the subtle background inside the dark card
const industryImage =
  'https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?auto=format&fit=crop&w=900&q=85';

const heroServices = [
  {
    title: "Paper Mill",
    subtitle: "Product enquiries",
    icon: Factory,
  },
  {
    title: "Manufacturing & Supply",
    subtitle: "Our business focus",
    icon: Building2,
  },
  {
    title: "Bulk Enquiries",
    subtitle: "Discuss purchase quantities",
    icon: Package,
  },
  {
    title: "Product Details",
    subtitle: "Specifications & availability",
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

export default function HeroSection() {
  return (
    <section className="relative min-h-[100vh] flex items-center justify-center overflow-hidden bg-white pt-[140px] lg:pt-[180px] pb-16 lg:pb-20">
      {/* Background Subtle Grid Pattern */}
      <div 
        className="absolute inset-0 z-0 opacity-[0.4]"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.04) 1px, transparent 1px)`,
          backgroundSize: '36px 36px',
          maskImage: 'linear-gradient(to bottom, black 40%, transparent Paper Mill)',
          WebkitMaskImage: 'linear-gradient(to bottom, black 40%, transparent Paper Mill)'
        }}
      />

      {/* Ambient Glows to add depth */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-red-50 blur-[100px] z-0 pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-gray-50 blur-[100px] z-0 pointer-events-none" />

      {/* Main Container */}
      <div className="container relative z-10 mx-auto px-5 sm:px-8 max-w-7xl">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* --- LEFT CONTENT (lg:col-span-7) --- */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="show"
            className="lg:col-span-7"
          >
            {/* Top Pill Badge */}
            <motion.div
              variants={fadeUp}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-white border border-gray-200 shadow-sm rounded-full mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-vertex-primary"></span>
              </span>
              <span className="text-[10px] font-bold tracking-widest uppercase text-gray-700">
                Paper Mill • Manufacturer & Supplier
              </span>
            </motion.div>

            {/* Main Headline - New Text and Reduced Size */}
            <motion.h1
              variants={fadeUp}
              className="text-4xl lg:text-5xl font-extrabold leading-[1.15] text-vertex-black mb-5 tracking-tight"
            >
              Paper Mill <span className="text-vertex-primary">Requirements.</span> <br />
              Let’s Talk <span className="text-vertex-primary">Production.</span>
            </motion.h1>

            {/* Subtext - New Text and Reduced Size */}
            <motion.p
              variants={fadeUp}
              className="text-base text-vertex-dark-gray mb-8 max-w-lg leading-relaxed"
            >
              Vertex Workforce Solutions is a manufacturer and supplier in Faridabad, Haryana. Explore our paper mill category and tell us what your business needs.
            </motion.p>

            {/* CTA Buttons - Scaled down slightly to match */}
            <motion.div
              variants={fadeUp}
              className="flex flex-col sm:flex-row gap-3 mb-10"
            >
              <Link
                to="/products"
                className="w-full sm:w-auto group px-7 py-3.5 bg-vertex-primary text-white font-bold rounded-xl hover:bg-red-700 transition-all duration-300 shadow-[0_8px_25px_rgba(220,38,38,0.25)] hover:shadow-[0_12px_35px_rgba(220,38,38,0.35)] flex items-center justify-center gap-2"
              >
                Explore Products
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1.5 transition-transform duration-300" />
              </Link>

              <Link
                to="/contact"
                className="w-full sm:w-auto group px-7 py-3.5 bg-white border border-gray-200 text-vertex-black font-bold rounded-xl hover:bg-gray-50 transition-all duration-300 flex items-center justify-center gap-2 shadow-sm"
              >
                Contact Us
                <ArrowUpRight className="h-4 w-4 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform duration-300" />
              </Link>
            </motion.div>

            {/* Divider line */}
            <motion.div
              variants={fadeUp}
              className="h-px w-full max-w-md bg-gradient-to-r from-gray-200 to-transparent mb-6"
            />

            {/* Stats Grid - Reduced Size */}
            <motion.div
              variants={fadeUp}
              className="grid grid-cols-3 gap-4 max-w-md"
            >
              <div>
                <div className="text-xl sm:text-2xl font-black text-vertex-black mb-0.5">
                  2016
                </div>
                <div className="text-[9px] font-bold uppercase tracking-widest text-gray-500">
                  TradeIndia Registration
                </div>
              </div>

              <div>
                <div className="text-xl sm:text-2xl font-black text-vertex-black mb-0.5">
                  Paper Mill
                </div>
                <div className="text-[9px] font-bold uppercase tracking-widest text-gray-500">
                  Product Category
                </div>
              </div>

              <div>
                <div className="text-xl sm:text-2xl font-black text-vertex-black mb-0.5">
                  Faridabad
                </div>
                <div className="text-[9px] font-bold uppercase tracking-widest text-gray-500">
                  Haryana, India
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* --- RIGHT VISUAL (lg:col-span-5) --- */}
          <motion.div
            initial={{ opacity: 0, x: 40, scale: 0.98 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="lg:col-span-5 relative w-full mt-10 lg:mt-0"
          >
            {/* Dark Premium Dashboard Card */}
            <div className="relative overflow-hidden rounded-2xl bg-vertex-black shadow-2xl border border-gray-800 p-6">
              {/* Image Overlay */}
              <img
                src={industryImage}
                alt="Industrial manufacturing"
                className="absolute inset-0 h-full w-full object-cover opacity-20 mix-blend-overlay pointer-events-none"
              />

              {/* Gradient to darken the background */}
              <div className="absolute inset-0 bg-gradient-to-br from-black/95 via-[#111]/90 to-[#222]/80 pointer-events-none" />
              
              {/* Subtle Red Glow inside card */}
              <div className="absolute -bottom-32 -right-32 h-64 w-64 rounded-full bg-vertex-primary/20 blur-[80px] pointer-events-none" />

              <div className="relative z-10 flex flex-col">
                {/* Card Header */}
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 shadow-inner backdrop-blur-sm">
                    <Factory className="h-5 w-5 text-white" />
                  </div>

                  <div className="text-right">
                    <div className="text-[8px] font-bold uppercase tracking-widest text-white/50">
                      Vertex Workforce Solutions
                    </div>
                    <div className="text-xs font-bold text-white mt-1">
                      Our Expertise
                    </div>
                  </div>
                </div>

                {/* Service List inside Card */}
                <div className="flex flex-col gap-2.5">
                  {heroServices.map((service) => {
                    const Icon = service.icon;
                    return (
                      <div
                        key={service.title}
                        className="
                          group flex min-h-[52px] w-full items-center justify-between
                          rounded-xl border border-white/5 bg-white/5 px-3 py-2.5
                          backdrop-blur-md transition-all duration-300 hover:bg-white/10 hover:border-white/10 cursor-pointer
                        "
                      >
                        <div className="flex items-center gap-3">
                          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 shrink-0 transition-colors duration-300 group-hover:bg-vertex-primary">
                            <Icon className="h-4 w-4 text-gray-300 group-hover:text-white transition-colors" />
                          </div>

                          <div>
                            <div className="text-xs font-bold text-white">
                              {service.title}
                            </div>
                            <div className="text-[10px] font-medium text-white/50 mt-0.5">
                              {service.subtitle}
                            </div>
                          </div>
                        </div>
                        <ArrowRight className="h-3.5 w-3.5 text-white/30 group-hover:text-white group-hover:translate-x-1 transition-all duration-300 shrink-0 ml-2" />
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Floating Stat Badge overlapping the card */}
            <motion.div
              animate={{ y: [-6, 6, -6] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-6 -left-4 sm:-left-6 hidden md:flex items-center gap-3 rounded-xl border border-gray-100 bg-white/95 backdrop-blur-xl p-3 shadow-[0_15px_30px_-10px_rgba(0,0,0,0.15)]"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-50">
                <Settings className="h-5 w-5 text-vertex-primary" />
              </div>
              <div>
                <div className="text-lg font-black leading-tight text-vertex-black">
                  Vertex
                </div>
                <div className="text-[9px] font-bold uppercase tracking-widest text-gray-500 mt-0.5">
                  Manufacturer & Supplier
                </div>
              </div>
            </motion.div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}

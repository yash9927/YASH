import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ShieldCheck,
  UserCheck,
  Clock,
  Crosshair,
  Award,
  Building2,
  CheckCircle2
} from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 }
  }
};

const floatSlow = {
  y: [-6, 6, -6],
  transition: { duration: 5, repeat: Infinity, ease: "easeInOut" }
};

const AboutUs = () => {
  return (
    <section className="relative overflow-hidden bg-white py-20 md:py-28">
      {/* Background Subtle Grid Pattern */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #CBD5E1 1px, transparent 0)`,
          backgroundSize: '32px 32px'
        }}
      />

      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14 xl:gap-20">

          {/* ========================================== */}
          {/* LEFT: Aesthetic Visual Comp                 */}
          {/* ========================================== */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative w-full lg:col-span-6"
          >
            {/* Main Visual Card */}
            <div className="relative z-10 w-full overflow-hidden rounded-[2rem] border border-slate-200/80 bg-slate-900 shadow-[0_25px_60px_rgba(8,20,38,0.14)]">
              {/* High-quality corporate security & facility team visual */}
              <img
                src="https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=1200&q=80"
                alt="Iron Lock Security & Manpower Operation"
                className="h-[440px] w-full object-cover opacity-90 transition-transform duration-700 hover:scale-105 sm:h-[500px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#081426]/90 via-[#081426]/30 to-transparent" />

              {/* Bottom In-Image Badge */}
              <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between rounded-xl border border-white/15 bg-white/10 p-4 backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#169DD7] text-white shadow-md">
                    <Building2 className="h-5 w-5" />
                  </div>
                  <div>
                    <h5 className="text-[13px] font-bold text-white">Tier-1 Deployment</h5>
                    <p className="text-[11px] font-medium text-white/75">Enterprise & Commercial Sites</p>
                  </div>
                </div>
                <span className="rounded-full border border-emerald-500/30 bg-emerald-500/20 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-emerald-300">
                  Verified
                </span>
              </div>
            </div>

            {/* Floating Glassmorphic Pill - Top Right */}
            <motion.div
              animate={floatSlow}
              className="absolute -right-3 -top-5 z-20 flex items-center gap-3 rounded-2xl border border-slate-200/90 bg-white/95 p-3.5 shadow-xl backdrop-blur-md sm:-right-6"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EDF8FC] text-[#169DD7]">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <div className="text-[15px] font-black leading-none text-[#081426]">100%</div>
                <div className="mt-1 text-[9px] font-extrabold uppercase tracking-wider text-slate-400">
                  Vetted Personnel
                </div>
              </div>
            </motion.div>

            {/* Floating Glassmorphic Pill - Bottom Left */}
            <motion.div
              animate={floatSlow}
              transition={{ delay: 1 }}
              className="absolute -bottom-5 -left-3 z-20 flex items-center gap-3.5 rounded-2xl border border-slate-200/90 bg-white/95 px-4 py-3 shadow-xl backdrop-blur-md sm:-left-6"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#081426] text-white">
                <Award className="h-5 w-5 text-[#169DD7]" />
              </div>
              <div>
                <div className="text-[14px] font-black leading-none text-[#081426]">Industry Leader</div>
                <div className="mt-1 text-[9px] font-bold uppercase tracking-wider text-slate-400">
                  Security & Staffing
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* ========================================== */}
          {/* RIGHT: Structured Content & Core Highlights */}
          {/* ========================================== */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-50px" }}
            className="flex flex-col lg:col-span-6"
          >
            {/* Pill Badge */}
            <motion.div variants={fadeUp} className="mb-4 self-start">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 shadow-sm">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#169DD7] opacity-75"></span>
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#169DD7]"></span>
                </span>
                <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#081426]">
                  About Iron Lock
                </span>
              </div>
            </motion.div>

            {/* Headline */}
            <motion.h2
              variants={fadeUp}
              className="text-3xl font-extrabold leading-[1.12] tracking-tight text-[#081426] sm:text-4xl lg:text-[44px] xl:text-[48px]"
            >
              Protection Engineered for <br className="hidden sm:block" />
              <span className="text-[#169DD7]">Reliability.</span> Manpower <br className="hidden sm:block" />
              Built for <span className="text-[#169DD7]">Performance.</span>
            </motion.h2>

            {/* Detailed Narrative */}
            <motion.div variants={fadeUp} className="mt-5 space-y-3.5 text-[14px] font-medium leading-relaxed text-slate-600 sm:text-[15px]">
              <p>
                Iron Lock provides comprehensive security and trained manpower solutions tailored to commercial facilities, residential complexes, and industrial hubs. We eliminate operational vulnerabilities through disciplined deployment and active oversight.
              </p>
              <p>
                Every security officer and staff member undergo mandatory background verification, emergency response drills, and site-specific protocol training before stepping onto your premises.
              </p>
            </motion.div>

            {/* 4 Feature Cards */}
            <motion.div variants={fadeUp} className="mt-7 grid grid-cols-1 gap-3.5 border-t border-slate-100 pt-6 sm:grid-cols-2">
              <div className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#169DD7]/10 text-[#169DD7]">
                  <UserCheck className="h-4 w-4" />
                </div>
                <div>
                  <h4 className="text-[13px] font-bold text-[#081426]">Vetted Personnel</h4>
                  <p className="text-[11px] text-slate-500">Thorough background checks</p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#169DD7]/10 text-[#169DD7]">
                  <Crosshair className="h-4 w-4" />
                </div>
                <div>
                  <h4 className="text-[13px] font-bold text-[#081426]">Custom Protocols</h4>
                  <p className="text-[11px] text-slate-500">Site-specific strategies</p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#169DD7]/10 text-[#169DD7]">
                  <Clock className="h-4 w-4" />
                </div>
                <div>
                  <h4 className="text-[13px] font-bold text-[#081426]">24/7 Response</h4>
                  <p className="text-[11px] text-slate-500">Round-the-clock standby</p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#169DD7]/10 text-[#169DD7]">
                  <CheckCircle2 className="h-4 w-4" />
                </div>
                <div>
                  <h4 className="text-[13px] font-bold text-[#081426]">Scalable Staffing</h4>
                  <p className="text-[11px] text-slate-500">Instant workforce ramping</p>
                </div>
              </div>
            </motion.div>

            {/* CTA Button */}
            <motion.div variants={fadeUp} className="mt-8">
              <Link
                to="/about"
                className="
                  group inline-flex min-h-[48px] items-center justify-center gap-2.5 
                  rounded-xl bg-[#081426] px-6 text-[13px] font-bold text-white 
                  transition-all duration-200 hover:bg-[#169DD7] hover:shadow-md
                "
              >
                Learn More About Us
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default AboutUs;
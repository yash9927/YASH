import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Calculator,
  Briefcase,
  Scale,
  Users,
  GraduationCap,
  ArrowRight
} from 'lucide-react';
import PageHeader from '../components/shared/PageHeader';
import CTASection from '../components/home/CTASection';
import PageTransition from '../components/shared/PageTransition';

// Authentic data extracted strictly from "Company Profile-AMPL (1) (1).pdf"
const authenticServices = [
  {
    id: "payroll-management",
    title: "Payroll Management",
    icon: Calculator,
    description: "We provide world-class HR Services and solutions for Payroll from bottom to top management[cite: 1]. Our objective is to maintain a sustained growth record through post-deployment follow-ups and a continuing commitment to our clients[cite: 1].",
  },
  {
    id: "placement-services",
    title: "Placement Services",
    icon: Briefcase,
    description: "We are dedicated to building exceptional management teams for clients to compete in the global market[cite: 1]. We provide the perfect match and solutions for the human resource needs of our clients through long-term relationships built on experience and teamwork[cite: 1].",
  },
  {
    id: "legal-compliance",
    title: "Legal Compliances Management",
    icon: Scale,
    description: "We offer complete Legal Compliances Management[cite: 1]. Our mission is to provide a truly consultative and value-added service that allows our clients to achieve their strategic staffing needs safely and securely[cite: 1].",
  },
  {
    id: "contract-manpower",
    title: "Contract Manpower",
    icon: Users,
    description: "We supply Contractual Manpower for Blue-Collar and White-Collar requirements on a PAN India basis[cite: 1]. No task is bigger than the workforce of Adequate Management Private Ltd., and no deadline is impossible to accomplish[cite: 1].",
  },
  {
    id: "naps-apprenticeship",
    title: "NAPS, Apprenticeship & Training",
    icon: GraduationCap,
    description: "We provide services for NAPS & Apprenticeship[cite: 1]. Additionally, we offer various types of training programs to support individual employee development, including Motivational, Team Building, and Time Management training[cite: 1].",
  }
];

export default function Services() {
  return (
    <PageTransition>
      <div className="bg-white">
        <PageHeader
          title="Our Services"
          subtitle="World Class HR Services & Solutions[cite: 1]"
        />

        <div className="flex flex-col">
          {authenticServices.map((service, index) => {
            const isEven = index % 2 === 0;
            const Icon = service.icon;

            // Alternate gradients for visual premium feel
            const gradient = isEven
              ? 'from-navy via-navy to-cobalt'
              : 'from-orange via-[#d96a12] to-orange';

            return (
              <section
                key={service.id}
                className={`py-20 lg:py-28 overflow-hidden ${isEven ? 'bg-white' : 'bg-lightgray'}`}
              >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-12 lg:gap-20`}>

                    {/* ==================================================== */}
                    {/* Graphic Side: Abstract 3D Glassmorphism              */}
                    {/* ==================================================== */}
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: '-50px' }}
                      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                      className="w-full lg:w-1/2"
                    >
                      <div className={`relative w-full aspect-square md:aspect-[4/3] lg:aspect-[4/3] rounded-[2.5rem] bg-gradient-to-br ${gradient} flex items-center justify-center shadow-2xl overflow-hidden group`}>
                        {/* Background subtle icon */}
                        <Icon size={240} className="text-white opacity-10 absolute scale-150 group-hover:scale-125 transition-transform duration-1000 ease-out" />

                        {/* Glassmorphism center card */}
                        <div className="relative z-10 bg-white/10 backdrop-blur-xl p-10 rounded-3xl border border-white/20 shadow-[0_20px_40px_rgba(0,0,0,0.2)] group-hover:-translate-y-2 transition-transform duration-500">
                          <Icon size={72} className="text-white" strokeWidth={1.5} />
                        </div>

                        {/* Floating design elements */}
                        <div className="absolute top-8 right-8 w-3 h-3 bg-white/50 rounded-full animate-pulse" />
                        <div className="absolute bottom-12 left-12 w-20 h-2 bg-white/20 rounded-full" />
                      </div>
                    </motion.div>

                    {/* ==================================================== */}
                    {/* Text Side: Authentic Document Data                   */}
                    {/* ==================================================== */}
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: '-50px' }}
                      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
                      className="w-full lg:w-1/2"
                    >
                      <div className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-1.5 mb-6 shadow-sm">
                        <span className="font-heading text-xs font-bold uppercase tracking-widest text-navy">
                          Service 0{index + 1}
                        </span>
                      </div>

                      <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy mb-6 leading-[1.15] tracking-tight">
                        {service.title}
                      </h2>

                      <p className="font-body text-navy/70 text-lg leading-relaxed mb-10">
                        {service.description}
                      </p>

                      <Link
                        to="/contact"
                        className="inline-flex items-center gap-3 font-body font-bold text-orange hover:text-navy transition-colors group"
                      >
                        <span className="relative">
                          Consult With Our Experts
                          <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-orange/30 group-hover:bg-navy transition-colors" />
                        </span>
                        <div className="w-8 h-8 rounded-full bg-orange/10 group-hover:bg-navy/10 flex items-center justify-center transition-colors">
                          <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                        </div>
                      </Link>
                    </motion.div>

                  </div>
                </div>
              </section>
            );
          })}
        </div>

        <CTASection />
      </div>
    </PageTransition>
  );
}
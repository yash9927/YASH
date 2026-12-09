import { motion } from 'framer-motion';
import { 
  Settings, 
  ClipboardList, 
  BriefcaseBusiness, 
  Building2, 
  Target,
  CheckCircle2
} from 'lucide-react';
import WorkingProcess from '../components/sections/WorkingProcess';
import CTA from '../components/sections/CTA';

const approachSteps = [
  { title: "Understand the Requirement", icon: ClipboardList },
  { title: "Specify the Product", icon: Settings },
  { title: "Share Purchase Details", icon: Building2 },
  { title: "Confirm Terms", icon: BriefcaseBusiness }
];

const coreStrengths = [
  { 
    title: "Manufacturer & Supplier", 
    desc: "Listed on TradeIndia as a manufacturer and supplier." 
  },
  { 
    title: "Paper Mill Focus", 
    desc: "Paper mill is the product category on our company profile." 
  },
  { 
    title: "Based in Faridabad", 
    desc: "Our address is in New Industrial Town, Faridabad, Haryana." 
  },
  { 
    title: "Direct Enquiries", 
    desc: "Contact the company through its TradeIndia profile." 
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function About() {
  return (
    <main className="relative isolate overflow-hidden bg-white pt-32 pb-16 lg:pt-40 lg:pb-24">
      {/* Background Subtle Tech Grid (Exact match to Services) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-40"
        style={{
          backgroundImage:
            'linear-gradient(#f1f5f9 1px, transparent 1px), linear-gradient(90deg, #f1f5f9 1px, transparent 1px)',
          backgroundSize: '36px 36px',
          maskImage: 'linear-gradient(to bottom, black 40%, transparent Paper Mill)',
          WebkitMaskImage: 'linear-gradient(to bottom, black 40%, transparent Paper Mill)',
        }}
      />

      {/* Subtle Brand Accent Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-10 -translate-x-1/2 h-80 w-[600px] rounded-full bg-red-500/5 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 xl:px-6">
        
        {/* Single, Focused Header Area */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-1.5 shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-vertex-primary" />
            </span>
            <span className="text-[11px] font-bold uppercase tracking-widest text-gray-700">
              About Us
            </span>
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-vertex-black sm:text-5xl lg:text-6xl">
            Paper Mill Products for{' '}
            <span className="text-vertex-primary">Industrial Requirements.</span>
          </h1>

          <p className="mt-5 text-base leading-relaxed text-vertex-dark-gray sm:text-lg">
            Vertex Workforce Solutions is a manufacturer and supplier based in Faridabad, Haryana. Led by proprietor Mr. Mandeep Singh, the company lists paper mill as its product category on TradeIndia.
          </p>
        </div>

        {/* Mission Section (Clean White Card instead of Dark) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 mx-auto max-w-4xl rounded-2xl border border-gray-200/80 bg-white p-8 sm:p-10 shadow-sm text-center relative overflow-hidden"
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 h-1 w-24 bg-vertex-primary rounded-b-full" />
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-red-50 text-vertex-primary">
            <Target size={28} strokeWidth={1.8} />
          </div>
          <h2 className="text-2xl font-bold text-vertex-black mb-4">Our Product Focus</h2>
          <p className="text-base leading-relaxed text-vertex-dark-gray sm:text-lg">
            Paper mill requirements start with an understanding of the intended application. Share your capacity needs, specifications and purchase plans when contacting Vertex Workforce Solutions.
          </p>
        </motion.div>

        {/* Practical Approach Section */}
        <div className="mt-16 lg:mt-24">
          <div className="mb-10 text-center max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-vertex-black tracking-tight mb-4">
              A Practical, Client-Focused Approach
            </h2>
            <p className="text-sm sm:text-base text-vertex-dark-gray">
              Prepare your product details, required quantity, delivery location and timeline so your enquiry covers the essentials.
            </p>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-40px' }}
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {approachSteps.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={idx}
                  variants={cardVariants}
                  className="group relative flex flex-col items-center text-center rounded-2xl border border-gray-200/80 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-red-200 hover:shadow-xl hover:shadow-red-500/5"
                >
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-red-50 text-vertex-primary transition-colors duration-300 group-hover:bg-vertex-primary group-hover:text-white relative z-10">
                    <Icon size={26} strokeWidth={1.8} />
                  </div>
                  <h3 className="text-lg font-bold text-vertex-black group-hover:text-vertex-primary transition-colors duration-200 relative z-10">
                    {item.title}
                  </h3>
                  {/* Subtle decorative number */}
                  <div className="absolute right-4 bottom-2 text-5xl font-black text-gray-50 transition-colors duration-300 group-hover:text-red-50 z-0 select-none">
                    0{idx + 1}
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
        </div>

        {/* Core Strengths Section */}
        <div className="mt-16 lg:mt-24">
          <div className="mb-10 text-center">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-vertex-black tracking-tight">
              Core Strengths
            </h2>
          </div>
          
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-40px' }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {coreStrengths.map((strength, idx) => (
              <motion.div
                key={idx}
                variants={cardVariants}
                className="group flex flex-col sm:flex-row gap-5 p-6 lg:p-7 rounded-2xl border border-gray-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-red-200 hover:shadow-lg hover:shadow-red-500/5"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-red-50 text-vertex-primary transition-colors duration-300 group-hover:bg-vertex-primary group-hover:text-white">
                  <CheckCircle2 size={26} strokeWidth={1.8} />
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-2 text-vertex-black group-hover:text-vertex-primary transition-colors duration-300">
                    {strength.title}
                  </h3>
                  <p className="text-sm text-vertex-dark-gray leading-relaxed">
                    {strength.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

      </div>

      <div className="mt-16 lg:mt-24">
        <WorkingProcess />
      </div>

      <CTA
        heading="Let’s Discuss Your Paper Mill Requirement"
        description="Contact Vertex Workforce Solutions with your product specifications and purchase enquiry."
        buttons={[
          { text: "Get a Consultation", type: "primary", link: "/contact" }
        ]}
      />
    </main>
  );
}
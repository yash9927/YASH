import { motion } from 'framer-motion';
import { Check, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Industries from '../components/sections/Industries';
import CTA from '../components/sections/CTA';
import { services } from '../data/siteData';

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

export default function Services() {
  return (
    <main className="relative isolate overflow-hidden bg-white pt-32 pb-16 lg:pt-40 lg:pb-24">
      {/* Background Subtle Tech Grid */}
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
              Our Capabilities
            </span>
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-vertex-black sm:text-5xl lg:text-6xl">
            Paper Mill &{' '}
            <span className="text-vertex-primary">Purchase Enquiries.</span>
          </h1>

          <p className="mt-5 text-base leading-relaxed text-vertex-dark-gray sm:text-lg">
            Explore our paper mill category and share your purchase requirements. Confirm product specifications, availability and pricing directly with Vertex Workforce Solutions.
          </p>
        </div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-40px' }}
          className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8"
        >
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.id || service.title}
                variants={cardVariants}
                className="group relative flex flex-col justify-between rounded-2xl border border-gray-200/80 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-red-200 hover:shadow-xl hover:shadow-red-500/5"
              >
                <div>
                  <div className="mb-6 flex h-13 w-13 items-center justify-center rounded-xl bg-red-50 text-vertex-primary transition-colors duration-300 group-hover:bg-vertex-primary group-hover:text-white">
                    <Icon size={26} strokeWidth={1.8} />
                  </div>

                  <h2 className="text-xl font-bold text-vertex-black group-hover:text-vertex-primary transition-colors duration-200">
                    {service.title}
                  </h2>

                  <p className="mt-3 text-sm leading-6 text-vertex-dark-gray">
                    {service.description}
                  </p>

                  {service.benefits && (
                    <div className="mt-6 border-t border-gray-100 pt-5">
                      <p className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">
                        Enquiry Checklist
                      </p>
                      <ul className="space-y-2.5">
                        {service.benefits.map((benefit, idx) => (
                          <li key={idx} className="flex items-start gap-2.5 text-xs text-vertex-charcoal">
                            <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-red-50 text-vertex-primary">
                              <Check size={10} strokeWidth={3} />
                            </span>
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="mt-8 pt-4">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-vertex-primary transition-all group-hover:gap-2.5"
                  >
                    Enquire Now
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      <div className="mt-16 lg:mt-24">
        <Industries />
      </div>

      <CTA
        heading="Planning a Paper Mill Purchase?"
        description="Share your product requirements, quantity and delivery location to start a conversation."
        buttons={[
          { text: 'Send an Enquiry', type: 'primary', link: '/contact' },
          { text: 'View TradeIndia Profile', type: 'secondary', href: 'https://www.tradeindia.com/vertex-industries-10549694/' },
        ]}
      />
    </main>
  );
}
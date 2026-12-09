import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import CTA from '../components/sections/CTA';
import { faqs } from '../data/siteData';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <main className="relative isolate overflow-hidden bg-white pt-32 pb-16 lg:pt-40 lg:pb-24">
      {/* Background Subtle Tech Grid (Exact match to Services/About) */}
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
        
        {/* Single, Focused Header Area (Perfectly aligned with Services) */}
        <div className="mx-auto max-w-3xl text-center mb-16 lg:mb-20">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-1.5 shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-vertex-primary" />
            </span>
            <span className="text-[11px] font-bold uppercase tracking-widest text-gray-700">
              Frequently Asked Questions
            </span>
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-vertex-black sm:text-5xl lg:text-6xl">
            Answers to Common{' '}
            <span className="text-vertex-primary">Questions.</span>
          </h1>

          <p className="mt-5 text-base leading-relaxed text-vertex-dark-gray sm:text-lg">
            Find company information and guidance on product enquiries, quotations and purchase details.
          </p>
        </div>

        {/* FAQ Accordion Section */}
        <div className="max-w-4xl mx-auto">
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="bg-white border border-gray-200 hover:border-red-200 rounded-2xl overflow-hidden shadow-[0_4px_20px_rgb(0,0,0,0.02)] hover:shadow-lg hover:shadow-red-500/5 transition-all duration-300"
              >
                <button
                  className="w-full text-left px-6 py-5 sm:px-8 sm:py-6 flex items-center justify-between gap-4 outline-none focus-visible:ring-2 focus-visible:ring-vertex-primary bg-white hover:bg-gray-50/50 transition-colors"
                  onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                  aria-expanded={openIndex === index}
                >
                  <span className="font-bold text-lg sm:text-xl text-vertex-black pr-4">
                    {faq.question}
                  </span>
                  <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${openIndex === index ? 'bg-vertex-primary text-white' : 'bg-red-50 text-vertex-primary'}`}>
                    <ChevronDown 
                      className={`transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`}
                      size={20}
                      strokeWidth={2.5}
                    />
                  </div>
                </button>
                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-6 sm:px-8 sm:pb-8 pt-2 text-vertex-dark-gray text-base sm:text-lg leading-relaxed border-t border-gray-100 mx-2 sm:mx-4 mt-2">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-16 lg:mt-24">
        <CTA 
          heading="Still Have a Question?"
          description="Contact Vertex Workforce Solutions to discuss your paper mill requirement."
          buttons={[
            { text: "Contact Our Team", type: "primary", link: "/contact" }
          ]}
        />
      </div>
    </main>
  );
}
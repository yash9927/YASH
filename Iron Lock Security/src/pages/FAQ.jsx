import React from 'react';
import { HelpCircle } from 'lucide-react';
import ContactForm from '../components/sections/ContactForm';

const faqs = [
  {
    question: "What areas do you provide security services in?",
    answer: "We primarily operate in Faridabad, Delhi NCR, and surrounding regions, offering comprehensive security and manpower solutions."
  },
  {
    question: "Are your security guards trained?",
    answer: "Yes, all our security personnel undergo rigorous training in crowd control, emergency response, fire safety, and basic first aid before deployment."
  },
  {
    question: "Do you provide temporary manpower for events?",
    answer: "Absolutely. We provide specialized event security, bouncers, and housekeeping staff on a temporary or contract basis for corporate and private events."
  },
  {
    question: "How quickly can you deploy staff?",
    answer: "Depending on the requirement scale, we can typically deploy trained personnel within 24 to 48 hours of service agreement confirmation."
  }
];

const FAQ = () => {
  return (
    <>
      <div className="bg-brand-navy py-16 md:py-24 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Frequently Asked Questions</h1>
        <p className="text-white/80 max-w-2xl mx-auto px-6 text-lg">Find answers to common questions about our services and operations.</p>
      </div>

      <section className="bg-white py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-6 md:px-8">
          <div className="space-y-6">
            {faqs.map((faq, idx) => (
              <div key={idx} className="bg-brand-light p-6 rounded-md border border-gray-200">
                <div className="flex items-start">
                  <HelpCircle className="w-6 h-6 text-brand-cyan mr-4 shrink-0 mt-1" />
                  <div>
                    <h3 className="text-lg font-bold text-brand-charcoal mb-2">{faq.question}</h3>
                    <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactForm />
    </>
  );
};

export default FAQ;
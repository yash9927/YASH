import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail } from 'lucide-react';
import { contactInfo, securityServices, manpowerServices } from '../../data/siteData';
import Input from '../ui/Input';
import Button from '../ui/Button';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } }
};

const ContactForm = () => {
  const allServices = [...securityServices, ...manpowerServices];

  return (
    <section className="bg-gray-50 py-20 md:py-28">
      <div className="container mx-auto px-4 md:px-6">

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeUp}
          className="text-center mb-16"
        >
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#169DD7] mb-3 block">
            Contact Us
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-[#081426] mb-4 tracking-tight">
            Get In Touch
          </h2>
          <p className="text-base text-gray-500 max-w-2xl mx-auto font-medium">
            Ready to secure your premises or need professional manpower? Reach out to us today.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12">

          {/* --- INFO COLUMN (lg:col-span-5) --- */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 flex flex-col space-y-5"
          >
            <div className="bg-white border border-gray-100 shadow-sm rounded-2xl p-6 flex items-start group hover:border-[#169DD7]/30 transition-colors">
              <div className="w-12 h-12 bg-[#F3FAFD] rounded-xl flex items-center justify-center text-[#169DD7] shrink-0 mr-4">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-lg text-[#081426] mb-1">Our Office</h3>
                <p className="text-gray-500 text-[14px] leading-relaxed font-medium">{contactInfo.address}</p>
              </div>
            </div>

            <div className="bg-white border border-gray-100 shadow-sm rounded-2xl p-6 flex items-start group hover:border-[#169DD7]/30 transition-colors">
              <div className="w-12 h-12 bg-[#F3FAFD] rounded-xl flex items-center justify-center text-[#169DD7] shrink-0 mr-4">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-lg text-[#081426] mb-1">Phone Number</h3>
                <a href={`tel:${contactInfo.phone.replace(/[^\d+]/g, '')}`} className="text-gray-500 text-[14px] font-medium hover:text-[#169DD7] transition-colors">
                  {contactInfo.phone}
                </a>
              </div>
            </div>

            <div className="bg-white border border-gray-100 shadow-sm rounded-2xl p-6 flex items-start group hover:border-[#169DD7]/30 transition-colors">
              <div className="w-12 h-12 bg-[#F3FAFD] rounded-xl flex items-center justify-center text-[#169DD7] shrink-0 mr-4">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-lg text-[#081426] mb-1">Email Address</h3>
                <a href={`mailto:${contactInfo.email}`} className="text-gray-500 text-[14px] font-medium hover:text-[#169DD7] transition-colors">
                  {contactInfo.email}
                </a>
              </div>
            </div>
          </motion.div>

          {/* --- FORM COLUMN (lg:col-span-7) --- */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-7 bg-white shadow-xl shadow-gray-200/40 border border-gray-100 rounded-3xl p-8 lg:p-10"
          >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-bold text-[#081426] mb-2">Full Name</label>
                  <Input type="text" id="name" placeholder="John Doe" className="w-full bg-gray-50" />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-bold text-[#081426] mb-2">Email Address</label>
                  <Input type="email" id="email" placeholder="john@example.com" className="w-full bg-gray-50" />
                </div>
              </div>

              <div>
                <label htmlFor="service" className="block text-sm font-bold text-[#081426] mb-2">Service Interested In</label>
                <div className="relative">
                  <select
                    id="service"
                    defaultValue=""
                    className="w-full h-12 border border-gray-200 rounded-xl px-4 text-gray-700 bg-gray-50 appearance-none focus:outline-none focus:border-[#169DD7] focus:ring-1 focus:ring-[#169DD7] transition-all font-medium text-sm"
                  >
                    <option value="" disabled>Select a service</option>
                    {allServices.map((service, idx) => (
                      <option key={idx} value={service}>{service}</option>
                    ))}
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none text-gray-400">
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                      <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" fillRule="evenodd"></path>
                    </svg>
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-bold text-[#081426] mb-2">Message</label>
                <Input type="textarea" id="message" rows="4" placeholder="How can we help you?" className="w-full bg-gray-50" />
              </div>

              <Button type="submit" className="w-full h-14 bg-[#081426] hover:bg-[#169DD7] text-white font-bold rounded-xl transition-all shadow-md">
                Send Message
              </Button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default ContactForm;
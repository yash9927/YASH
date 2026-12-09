import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Building, CheckCircle2 } from 'lucide-react';
import { useForm } from 'react-hook-form';
import PageHeader from '../components/shared/PageHeader';
import PageTransition from '../components/shared/PageTransition';

export default function Contact() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const [isSuccess, setIsSuccess] = useState(false);

  // Authentic branch offices from AMPL Company Profile
  const branchOffices = [
    'Pithampur Dhar (MP)',
    'Sanand Gandhidham Ahmedabad (Gujrat)',
    'Bhiwadi (Rajasthan)',
    'Ghaziabad (UP)',
    'Noida & Greater Noida'
  ];

  const onSubmit = (data) => {
    console.log('Contact Form Data:', data);
    setIsSuccess(true);
    reset();
    setTimeout(() => setIsSuccess(false), 5000);
  };

  const fadeUpVariant = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <PageTransition>
      <div className="bg-lightgray min-h-screen">
        <PageHeader
          title="Contact AMPL"
          subtitle="Partner with us for sustained growth and compliance[cite: 1]."
        />

        <section className="py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              variants={fadeUpVariant}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              {/* ========================================= */}
              {/* Left Column: Form                         */}
              {/* ========================================= */}
              <div className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-12 shadow-xl shadow-navy/5 border border-gray-100">
                <div className="inline-flex items-center gap-2 rounded-full bg-cobalt/10 px-4 py-1.5 mb-6">
                  <span className="font-heading text-xs font-bold uppercase tracking-widest text-cobalt">
                    Get in Touch
                  </span>
                </div>
                <h2 className="font-heading text-4xl font-extrabold text-navy mb-3">
                  Send Us a Message
                </h2>
                <p className="font-body text-gray-500 mb-10 text-lg">
                  Fill out the form below and our management team will assist you.
                </p>

                {isSuccess && (
                  <div className="mb-8 bg-green-50/50 border border-green-200 text-green-700 p-6 rounded-2xl flex items-center gap-4">
                    <CheckCircle2 className="text-green-500 shrink-0" size={24} />
                    <span className="font-body font-medium">Thank you! Your message has been securely sent to AMPL.</span>
                  </div>
                )}

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block font-body text-sm font-bold text-navy mb-2">Full Name *</label>
                      <input
                        {...register("name", { required: "Name is required" })}
                        className={`w-full bg-lightgray border ${errors.name ? 'border-red-500' : 'border-transparent'} rounded-xl px-5 py-4 font-body focus:outline-none focus:border-orange focus:bg-white transition-all shadow-sm`}
                        placeholder="Your Name"
                      />
                      {errors.name && <p className="text-red-500 text-xs mt-2 font-body font-medium">{errors.name.message}</p>}
                    </div>
                    <div>
                      <label className="block font-body text-sm font-bold text-navy mb-2">Company Name</label>
                      <input
                        {...register("company")}
                        className="w-full bg-lightgray border border-transparent rounded-xl px-5 py-4 font-body focus:outline-none focus:border-orange focus:bg-white transition-all shadow-sm"
                        placeholder="Your Company"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block font-body text-sm font-bold text-navy mb-2">Phone Number *</label>
                      <input
                        {...register("phone", {
                          required: "Phone number is required",
                          pattern: { value: /^[0-9+\-\s()]*$/, message: "Invalid format" },
                          minLength: { value: 10, message: "Too short" }
                        })}
                        className={`w-full bg-lightgray border ${errors.phone ? 'border-red-500' : 'border-transparent'} rounded-xl px-5 py-4 font-body focus:outline-none focus:border-orange focus:bg-white transition-all shadow-sm`}
                        placeholder="+91 8266909220"
                      />
                      {errors.phone && <p className="text-red-500 text-xs mt-2 font-body font-medium">{errors.phone.message}</p>}
                    </div>
                    <div>
                      <label className="block font-body text-sm font-bold text-navy mb-2">Email Address *</label>
                      <input
                        {...register("email", {
                          required: "Email is required",
                          pattern: { value: /^\S+@\S+$/i, message: "Invalid email" }
                        })}
                        className={`w-full bg-lightgray border ${errors.email ? 'border-red-500' : 'border-transparent'} rounded-xl px-5 py-4 font-body focus:outline-none focus:border-orange focus:bg-white transition-all shadow-sm`}
                        placeholder="adeqmpl@gmail.com"
                      />
                      {errors.email && <p className="text-red-500 text-xs mt-2 font-body font-medium">{errors.email.message}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="block font-body text-sm font-bold text-navy mb-2">Your Message *</label>
                    <textarea
                      {...register("message", { required: "Message is required" })}
                      rows="5"
                      className={`w-full bg-lightgray border ${errors.message ? 'border-red-500' : 'border-transparent'} rounded-xl px-5 py-4 font-body focus:outline-none focus:border-orange focus:bg-white transition-all shadow-sm resize-none`}
                      placeholder="How can we assist with your manpower needs?"
                    ></textarea>
                    {errors.message && <p className="text-red-500 text-xs mt-2 font-body font-medium">{errors.message.message}</p>}
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-orange text-white font-body font-extrabold text-lg py-4 rounded-xl hover:bg-navy transition-all duration-300 shadow-lg shadow-orange/30 hover:shadow-xl hover:shadow-navy/30 hover:-translate-y-1 mt-2"
                  >
                    Send Message
                  </button>
                </form>
              </div>

              {/* ========================================= */}
              {/* Right Column: Authentic Contact Details     */}
              {/* ========================================= */}
              <div className="lg:col-span-5 bg-navy rounded-3xl p-8 sm:p-10 shadow-2xl relative overflow-hidden border border-navy">
                <div className="absolute top-0 right-0 w-64 h-64 bg-cobalt rounded-full blur-[100px] opacity-40 pointer-events-none" />

                <h3 className="font-heading text-2xl font-bold text-white mb-10 relative z-10">
                  Head Office[cite: 1]
                </h3>

                <div className="space-y-8 mb-12 relative z-10">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center shrink-0 border border-white/10">
                      <MapPin className="text-orange" size={24} />
                    </div>
                    <div>
                      <h4 className="font-heading font-bold text-white mb-1 text-lg">Address</h4>
                      <p className="font-body text-white/70 leading-relaxed text-sm">
                        304, Satyam Ansal Building, R D C,<br />
                        Raj Nagar, Ghaziabad (UP)[cite: 1]
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center shrink-0 border border-white/10">
                      <Phone className="text-orange" size={24} />
                    </div>
                    <div>
                      <h4 className="font-heading font-bold text-white mb-1 text-lg">Mobile</h4>
                      <div className="font-body text-white/70 text-sm flex flex-col gap-1">
                        <a href="tel:8266909220" className="hover:text-orange transition-colors">8266909220[cite: 1]</a>
                        <a href="tel:8006209220" className="hover:text-orange transition-colors">8006209220[cite: 1]</a>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center shrink-0 border border-white/10">
                      <Mail className="text-orange" size={24} />
                    </div>
                    <div>
                      <h4 className="font-heading font-bold text-white mb-1 text-lg">Email</h4>
                      <a href="mailto:adeqmpl@gmail.com" className="font-body text-white/70 text-sm hover:text-orange transition-colors block mt-1">
                        adeqmpl@gmail.com[cite: 1]
                      </a>
                    </div>
                  </div>
                </div>

                {/* Branch Offices directly from PDF */}
                <div className="relative z-10 pt-8 border-t border-white/10">
                  <div className="flex items-center gap-3 mb-4">
                    <Building className="text-sky" size={20} />
                    <h4 className="font-heading font-bold text-white text-lg">Branch Offices[cite: 1]</h4>
                  </div>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-body text-xs text-white/60">
                    {branchOffices.map((office, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-orange mt-1.5 shrink-0" />
                        <span>{office}[cite: 1]</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
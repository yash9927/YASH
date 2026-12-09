import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, CheckCircle2 } from 'lucide-react';
import { useForm } from 'react-hook-form';
import PageHeader from '../components/shared/PageHeader';
import PageTransition from '../components/shared/PageTransition';

export default function Careers() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const [isSuccess, setIsSuccess] = useState(false);

  // Authentic locations strictly from AMPL Company Profile PDF
  const authenticLocations = [
    'Bangalore (Karnataka)',
    'Indore / Pithampur (M.P)',
    'Bhiwadi (Rajasthan)',
    'Sanand / Gandhidham (Gujrat)',
    'Faridabad (Haryana)',
    'Ghaziabad / Noida (U.P)',
    'Haridwar (UK)',
    'Kala Amb (Himachal)'
  ];

  const onSubmit = (data) => {
    console.log('Careers Form Data:', data);
    setIsSuccess(true);
    reset();
    setTimeout(() => setIsSuccess(false), 5000);
  };

  const scrollToForm = (e) => {
    e.preventDefault();
    document.getElementById('apply-form').scrollIntoView({ behavior: 'smooth' });
  };

  const fadeUpVariant = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <PageTransition>
      <div className="bg-white pb-20">
        <PageHeader
          title="Careers at AMPL"
          subtitle="Build your future with a trusted PAN-India Manpower Partner[cite: 1]."
        />

        <section className="py-20 lg:py-28 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            {/* Header Content */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              variants={fadeUpVariant}
              className="text-center max-w-3xl mx-auto mb-16"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-gray-100 bg-lightgray px-4 py-1.5 mb-6">
                <span className="font-heading text-xs font-bold uppercase tracking-widest text-navy">
                  Unlock Your Potential
                </span>
              </div>
              <h2 className="font-heading text-4xl sm:text-5xl font-extrabold text-navy mb-6 leading-tight">
                Join Our <span className="text-orange">Exceptional Team</span>
              </h2>
              <p className="font-body text-gray-600 text-lg leading-relaxed">
                Adequate Management Pvt. Ltd. is dedicated to building exceptional management teams to compete in the global market[cite: 1]. We provide perfect matches and opportunities for individual employee development across PAN India[cite: 1].
              </p>
            </motion.div>

            {/* Career Opportunities Grid */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              variants={{
                hidden: { opacity: 0 },
                visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
              }}
              className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24"
            >
              {/* Card 1: Placement & Contract */}
              <motion.div
                variants={fadeUpVariant}
                className="bg-navy rounded-3xl p-10 flex flex-col items-start border border-navy shadow-2xl relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 w-48 h-48 bg-cobalt rounded-full blur-[80px] opacity-40 group-hover:opacity-60 transition-opacity duration-500" />
                <div className="relative z-10 w-full flex-grow">
                  <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center mb-8 border border-white/10 group-hover:scale-110 transition-transform duration-300">
                    <Briefcase className="text-white" size={32} strokeWidth={1.5} />
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-white mb-4">
                    Placement & Contract Manpower
                  </h3>
                  <p className="font-body text-white/70 leading-relaxed mb-8">
                    We offer contractual manpower opportunities for Blue-Collar & White-Collar roles across our top-tier corporate client network[cite: 1].
                  </p>
                </div>
                <a
                  href="#apply-form"
                  onClick={scrollToForm}
                  className="relative z-10 w-full text-center bg-white/10 hover:bg-white hover:text-navy text-white font-body font-bold py-3 rounded-xl transition-all duration-300 border border-white/20"
                >
                  Apply For Placement
                </a>
              </motion.div>

              {/* Card 2: NAPS & Apprenticeship */}
              <motion.div
                variants={fadeUpVariant}
                className="bg-lightgray rounded-3xl p-10 flex flex-col items-start border border-gray-100 shadow-lg shadow-navy/5 relative overflow-hidden group hover:shadow-xl transition-shadow"
              >
                <div className="relative z-10 w-full flex-grow">
                  <div className="w-16 h-16 rounded-2xl bg-orange/10 flex items-center justify-center mb-8 group-hover:bg-orange transition-colors duration-300">
                    <GraduationCap className="text-orange group-hover:text-white transition-colors duration-300" size={32} strokeWidth={1.5} />
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-navy mb-4">
                    NAPS & Apprenticeship
                  </h3>
                  <p className="font-body text-navy/70 leading-relaxed mb-8">
                    Start your career journey with structured apprenticeship and training programs (including Motivational, Team Building, and Time Management)[cite: 1].
                  </p>
                </div>
                <a
                  href="#apply-form"
                  onClick={scrollToForm}
                  className="relative z-10 w-full text-center bg-white border border-gray-200 hover:border-orange hover:bg-orange hover:text-white text-navy font-body font-bold py-3 rounded-xl transition-all duration-300"
                >
                  Join Apprenticeship
                </a>
              </motion.div>
            </motion.div>

            {/* Application Form */}
            <motion.div
              id="apply-form"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              variants={fadeUpVariant}
              className="max-w-3xl mx-auto bg-white rounded-[2.5rem] p-8 sm:p-12 shadow-2xl shadow-navy/10 border border-gray-100 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-navy via-cobalt to-orange" />

              <div className="text-center mb-10">
                <h3 className="font-heading text-3xl font-extrabold text-navy mb-3">
                  Submit Your Profile
                </h3>
                <p className="font-body text-gray-500">
                  Fill out the form below to connect with our recruitment team.
                </p>
              </div>

              {isSuccess && (
                <div className="mb-8 bg-green-50/50 border border-green-200 text-green-700 p-6 rounded-2xl flex items-center gap-4">
                  <CheckCircle2 className="text-green-500 shrink-0" size={24} />
                  <span className="font-body font-medium">Success! Your details have been submitted to AMPL. We'll be in touch soon.</span>
                </div>
              )}

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div>
                  <label className="block font-body text-sm font-bold text-navy mb-2">Full Name *</label>
                  <input
                    {...register("fullName", { required: "Full name is required" })}
                    className={`w-full bg-lightgray border ${errors.fullName ? 'border-red-500' : 'border-transparent'} rounded-xl px-5 py-4 font-body focus:outline-none focus:border-orange focus:bg-white transition-all shadow-sm`}
                    placeholder="Enter your full name"
                  />
                  {errors.fullName && <p className="text-red-500 text-xs mt-2 font-body font-medium">{errors.fullName.message}</p>}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block font-body text-sm font-bold text-navy mb-2">Phone Number *</label>
                    <input
                      {...register("phone", {
                        required: "Phone number is required",
                        pattern: { value: /^[0-9+\-\s()]*$/, message: "Invalid phone format" },
                        minLength: { value: 10, message: "Phone number is too short" }
                      })}
                      className={`w-full bg-lightgray border ${errors.phone ? 'border-red-500' : 'border-transparent'} rounded-xl px-5 py-4 font-body focus:outline-none focus:border-orange focus:bg-white transition-all shadow-sm`}
                      placeholder="+91 XXXXX XXXXX"
                    />
                    {errors.phone && <p className="text-red-500 text-xs mt-2 font-body font-medium">{errors.phone.message}</p>}
                  </div>
                  <div>
                    <label className="block font-body text-sm font-bold text-navy mb-2">Email Address *</label>
                    <input
                      {...register("email", {
                        required: "Email is required",
                        pattern: { value: /^\S+@\S+$/i, message: "Invalid email format" }
                      })}
                      className={`w-full bg-lightgray border ${errors.email ? 'border-red-500' : 'border-transparent'} rounded-xl px-5 py-4 font-body focus:outline-none focus:border-orange focus:bg-white transition-all shadow-sm`}
                      placeholder="email@example.com"
                    />
                    {errors.email && <p className="text-red-500 text-xs mt-2 font-body font-medium">{errors.email.message}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block font-body text-sm font-bold text-navy mb-2">Preferred Location *</label>
                    <select
                      {...register("location", { required: "Location is required" })}
                      className={`w-full bg-lightgray border ${errors.location ? 'border-red-500' : 'border-transparent'} rounded-xl px-5 py-4 font-body focus:outline-none focus:border-orange focus:bg-white transition-all shadow-sm text-navy`}
                    >
                      <option value="">Select a location...</option>
                      {authenticLocations.map((loc, idx) => (
                        <option key={idx} value={loc}>{loc}</option>
                      ))}
                      <option value="Anywhere">Anywhere (PAN India)</option>
                    </select>
                    {errors.location && <p className="text-red-500 text-xs mt-2 font-body font-medium">{errors.location.message}</p>}
                  </div>
                  <div>
                    <label className="block font-body text-sm font-bold text-navy mb-2">Role Interested In</label>
                    <input
                      {...register("role")}
                      className="w-full bg-lightgray border border-transparent rounded-xl px-5 py-4 font-body focus:outline-none focus:border-orange focus:bg-white transition-all shadow-sm"
                      placeholder="e.g. IT, Admin, Blue-Collar"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-body text-sm font-bold text-navy mb-2">Message / Cover Note</label>
                  <textarea
                    {...register("message")}
                    rows="4"
                    className="w-full bg-lightgray border border-transparent rounded-xl px-5 py-4 font-body focus:outline-none focus:border-orange focus:bg-white transition-all shadow-sm resize-none"
                    placeholder="Briefly describe your experience..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-orange text-white font-body font-extrabold text-lg py-4 rounded-xl hover:bg-navy transition-all duration-300 shadow-lg shadow-orange/30 hover:shadow-xl hover:shadow-navy/30 hover:-translate-y-1 mt-4"
                >
                  Submit Application
                </button>
              </form>
            </motion.div>

          </div>
        </section>
      </div>
    </PageTransition>
  );
}
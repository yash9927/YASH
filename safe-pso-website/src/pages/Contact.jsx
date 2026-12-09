import React from 'react';
import { motion } from 'framer-motion';
import {
  Phone,
  Mail,
  MapPin,
  Globe,
  Clock,
  ShieldAlert,
  Send,
  MessageSquare,
  ShieldCheck,
  Building
} from 'lucide-react';

import SEO from '../components/SEO';
import SectionHeading from '../components/SectionHeading';
import BookingForm from '../components/BookingForm';

export default function Contact() {
  const mapEmbedUrl =
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14013.197943588965!2d77.294644!3d28.6036846!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDM2JzEzLjMiTiA3N8KwMTgnMTYuNyJF!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin';

  return (
    <>
      <SEO
        title="Contact Us for VIP Security and Bouncer Booking | New Delhi"
        description="Get immediate assistance for armed PSOs, bodyguards and event bouncers in Delhi NCR. Available 24/7 with 2-hour rapid deployment. Call +91 99902 66712."
        canonical="/contact"
      />

      {/* Header */}
      <section className="bg-[#0E1626] text-white py-20 lg:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-shield-dark-pattern opacity-40 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#B8893A]/20 border border-[#B8893A]/40 text-xs sm:text-sm text-[#D9B96A] font-medium mb-4">
              <Clock className="w-4 h-4" />
              <span>Available 24/7 Across Delhi NCR</span>
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              Contact Us for VIP Security and Bouncer Booking
            </h1>
            <p className="text-base sm:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Get immediate assistance for armed PSOs, bodyguards and event bouncers in Delhi NCR. Available 24/7 with 2-hour rapid deployment.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Prominent Warning Box */}
      <section className="bg-white pt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-6 rounded-2xl bg-[#FBF6EA] border-2 border-[#B8893A] shadow-md flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-start sm:items-center gap-4">
              <div className="p-3 rounded-xl bg-[#B8893A] text-white shrink-0">
                <ShieldAlert className="w-7 h-7" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-lg text-[#0E1626] mb-1">
                  Official Consumer Protection Advisory
                </h3>
                <p className="text-sm text-[#4B5563] leading-relaxed">
                  <strong className="text-[#0E1626]">Alert:</strong> We never ask for any advance payment before staff deployment. Beware of online fraud! Always pay after evaluating our team.
                </p>
              </div>
            </div>

            <a
              href="tel:+918178655049"
              className="shrink-0 px-5 py-2.5 rounded-xl bg-[#0E1626] hover:bg-[#1C2535] text-[#D9B96A] font-bold text-xs sm:text-sm border border-[#B8893A]/40 transition-colors whitespace-nowrap"
            >
              Official Helpline: +91 81786 55049
            </a>
          </div>
        </div>
      </section>

      {/* Contact Channels & Booking Form */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Column: Direct Info Cards */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <h3 className="font-serif text-2xl font-bold text-[#0E1626] mb-2">
                  Headquarters & Control Center
                </h3>
                <p className="text-sm text-[#4B5563] leading-relaxed">
                  Call our duty operations officer directly for immediate 2-hour deployment or dispatch coordination.
                </p>
              </div>

              {/* Phone & Urgent Booking */}
              <div className="p-6 rounded-2xl bg-[#F7F8FA] border border-[#E4E7EC] hover:border-[#B8893A]/40 transition-all">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#B8893A]/15 border border-[#B8893A]/30 text-[#B8893A] flex items-center justify-center shrink-0">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-base text-[#0E1626]">
                      Phone / Urgent Booking Desk
                    </h4>
                    <p className="text-xs text-slate-500 mb-2">Available 24 hours a day, 7 days a week</p>
                    <a
                      href="tel:+919990266712"
                      className="text-base sm:text-lg font-black text-[#0E1626] hover:text-[#B8893A] transition-colors block"
                    >
                      +91 99902 66712
                    </a>
                    <a
                      href="https://wa.me/919990266712?text=Hi%2C%20I%20need%20security%20services"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-[#25D366] hover:underline inline-flex items-center gap-1 mt-1"
                    >
                      <span>WhatsApp Direct: +91 99902 66712</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Official Helpline */}
              <div className="p-6 rounded-2xl bg-[#F7F8FA] border border-[#E4E7EC] hover:border-[#B8893A]/40 transition-all">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#B8893A]/15 border border-[#B8893A]/30 text-[#B8893A] flex items-center justify-center shrink-0">
                    <ShieldAlert className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-base text-[#0E1626]">
                      Official Verification Helpline
                    </h4>
                    <p className="text-xs text-slate-500 mb-2">Verify deployed personnel & management escalation</p>
                    <a
                      href="tel:+918178655049"
                      className="text-base sm:text-lg font-bold text-[#0E1626] hover:text-[#B8893A] transition-colors block"
                    >
                      +91 81786 55049
                    </a>
                  </div>
                </div>
              </div>

              {/* Email & Web */}
              <div className="p-6 rounded-2xl bg-[#F7F8FA] border border-[#E4E7EC] hover:border-[#B8893A]/40 transition-all">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#B8893A]/15 border border-[#B8893A]/30 text-[#B8893A] flex items-center justify-center shrink-0">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-base text-[#0E1626]">
                      Official Email & Web
                    </h4>
                    <p className="text-xs text-slate-500 mb-2">Corporate RFPs, retainers and invoice inquiries</p>
                    <a
                      href="mailto:safeservices.delhi@gmail.com"
                      className="text-sm font-semibold text-[#0E1626] hover:text-[#B8893A] block break-all"
                    >
                      safeservices.delhi@gmail.com
                    </a>
                    <a
                      href="https://www.safepso.co.in"
                      className="text-xs text-[#9C7229] hover:underline block mt-1"
                    >
                      www.safepso.co.in
                    </a>
                  </div>
                </div>
              </div>

              {/* Physical Location */}
              <div className="p-6 rounded-2xl bg-[#F7F8FA] border border-[#E4E7EC] hover:border-[#B8893A]/40 transition-all">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#B8893A]/15 border border-[#B8893A]/30 text-[#B8893A] flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-base text-[#0E1626]">
                      Registered Operational Base
                    </h4>
                    <p className="text-sm text-[#4B5563] mt-1">
                      New Delhi, Delhi NCR, India (Lat: 28.6036846, Lng: 77.304644)
                    </p>
                    <span className="text-xs text-emerald-700 font-semibold block mt-1">
                      Coverage: Delhi, Gurgaon, Noida, Gr. Noida, Ghaziabad, Faridabad
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Booking Form */}
            <div className="lg:col-span-7">
              <BookingForm />
            </div>
          </div>
        </div>
      </section>

      {/* Embedded Google Map Section */}
      <section className="py-12 bg-[#F7F8FA] border-t border-[#E4E7EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Physical Coordinates"
            title="Our Strategic Operational Base"
            subtitle="Central deployment control located in New Delhi for rapid 2-hour mobilization across the NCR perimeter."
          />

          <div className="rounded-2xl overflow-hidden shadow-xl border border-[#E4E7EC] h-96 w-full relative bg-slate-200">
            <iframe
              title="Safe PSO Security Headquarters New Delhi"
              src={mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </section>
    </>
  );
}

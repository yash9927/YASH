import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Award, Users, CheckCircle, ShieldAlert, Target, HeartHandshake, Eye, Clock, Phone, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

import SEO from '../components/SEO';
import SectionHeading from '../components/SectionHeading';
import CTASection from '../components/CTASection';
import StatsCounter from '../components/StatsCounter';

export default function About() {
  const coreValues = [
    {
      title: 'Discipline',
      desc: 'Military-grade punctuality, impeccably groomed turnout, and adherence to standard operational security protocols at all times.',
      icon: Award
    },
    {
      title: 'Loyalty & Discretion',
      desc: 'Absolute confidentiality regarding client travel, sensitive corporate negotiations, family routines, and personal matters.',
      icon: HeartHandshake
    },
    {
      title: 'Zero-Advance Ethical Code',
      desc: 'We eradicate advance fraud in the private security industry. Clients inspect and evaluate personnel on-site before financial commitments.',
      icon: ShieldAlert
    },
    {
      title: 'Unflinching Vigilance',
      desc: 'Active threat identification, 360-degree perimeter awareness, and proactive conflict de-escalation under all circumstances.',
      icon: Eye
    }
  ];

  return (
    <>
      <SEO
        title="About Us - Elite Ground-Level Protection"
        description="Learn about Safe PSO Bouncer Services in Delhi NCR. Built on discipline, loyalty, and pure trust with verified ex-servicemen, armed gunmen, and bouncers."
        canonical="/about"
      />

      {/* Page Header */}
      <section className="bg-[#0E1626] text-white py-20 lg:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-shield-dark-pattern opacity-40 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#B8893A]/20 border border-[#B8893A]/40 text-xs sm:text-sm text-[#D9B96A] font-medium mb-4">
              <Shield className="w-4 h-4" />
              <span>Safe Security Services Delhi NCR</span>
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              About Safe PSO Bouncer Services
            </h1>
            <p className="text-base sm:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Ground-level security built on discipline, loyalty, and pure trust. Protecting business titans, celebrities, and prestigious events across North India.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Who We Are Story */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <SectionHeading
                badge="Our Legacy & Foundation"
                title="Who We Are"
                align="left"
              />

              <p className="text-base sm:text-lg text-[#4B5563] leading-relaxed">
                Safe PSO Bouncer Services (also known as Safe Security Services) was established to bridge a dangerous gap in the private security market: the void between generic unarmed watchmen and truly professional, tactical personal protection officers.
              </p>

              <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">
                We serve high-net-worth individuals, celebrities, corporate leaders, legal luminaries, and premier event organizers across Delhi, Gurgaon, Noida, Ghaziabad, and Greater Noida. Led by seasoned security veterans and retired defense personnel, our agency executes every deployment with zero delay and an uncompromising ethical code.
              </p>

              <div className="p-5 rounded-2xl bg-[#FBF6EA] border border-[#B8893A]/40">
                <h4 className="font-serif font-bold text-[#0E1626] text-base mb-1">
                  Our Mission
                </h4>
                <p className="text-sm text-[#4B5563] leading-relaxed">
                  To provide absolute peace of mind through physically commanding, tactically sharp, and impeccably vetted security personnel who act as trusted sentinels for our clients’ lives, families, and high-stakes engagements.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-[#B8893A]/30">
                <img
                  src="https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80"
                  alt="Safe PSO security officers standing guard"
                  className="w-full h-[460px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E1626]/90 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <div className="font-serif font-bold text-lg text-[#D9B96A] mb-1">
                    Ex-Servicemen & Licensed Gunmen
                  </div>
                  <p className="text-xs text-slate-300">
                    BSF, Army Veterans, and NSG-trained specialists available for 24/7 VIP security.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Grid */}
      <section className="py-20 bg-[#F7F8FA] border-y border-[#E4E7EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="The Moral Compass"
            title="Our Core Values"
            subtitle="The foundational principles governing every PSO, gunman, and bouncer wearing our emblem."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreValues.map((val, idx) => {
              const Icon = val.icon;
              return (
                <div
                  key={idx}
                  className="bg-white p-7 rounded-2xl border border-[#E4E7EC] hover:border-[#B8893A]/40 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-[#FBF6EA] border border-[#B8893A]/30 text-[#B8893A] flex items-center justify-center mb-5">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-serif font-bold text-xl text-[#0E1626] mb-2.5">
                      {val.title}
                    </h3>
                    <p className="text-sm text-[#4B5563] leading-relaxed">
                      {val.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <StatsCounter />

      {/* Why Choose Us & Background Vetting */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Rigorous Standard Operating Procedure"
            title="How We Vet & Train Our Team"
            subtitle="Our three-tier filtration process guarantees that every security officer assigned to you is reliable, honorable, and physically capable."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl bg-white border border-[#E4E7EC] shadow-sm hover:shadow-md transition-shadow">
              <span className="w-10 h-10 rounded-full bg-[#B8893A] text-white flex items-center justify-center font-bold font-serif mb-5">
                01
              </span>
              <h3 className="font-serif font-bold text-xl text-[#0E1626] mb-3">
                Rigorous Background Vetting
              </h3>
              <p className="text-sm text-[#4B5563] leading-relaxed">
                Every candidate undergoes strict physical evaluation, residential background verification, Indian police criminal clearance, and independent verification of arms licenses and military service discharge certificates.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-white border border-[#E4E7EC] shadow-sm hover:shadow-md transition-shadow">
              <span className="w-10 h-10 rounded-full bg-[#B8893A] text-white flex items-center justify-center font-bold font-serif mb-5">
                02
              </span>
              <h3 className="font-serif font-bold text-xl text-[#0E1626] mb-3">
                Tactical & Psychological Sharpness
              </h3>
              <p className="text-sm text-[#4B5563] leading-relaxed">
                Beyond physical strength, our team undergoes specialized training in executive presence, verbal de-escalation, rapid counter-surveillance, firearm safety protocols, and emergency medical reaction drills.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-white border border-[#E4E7EC] shadow-sm hover:shadow-md transition-shadow">
              <span className="w-10 h-10 rounded-full bg-[#B8893A] text-white flex items-center justify-center font-bold font-serif mb-5">
                03
              </span>
              <h3 className="font-serif font-bold text-xl text-[#0E1626] mb-3">
                Specialized Event & VIP Skillsets
              </h3>
              <p className="text-sm text-[#4B5563] leading-relaxed">
                Personnel are cross-trained for distinct mission requirements: corporate boardroom security, high-society wedding crowd control, female VIP screening, and 24/7 outstation highway convoys across state lines.
              </p>
            </div>
          </div>

          <div className="mt-14 p-6 rounded-2xl bg-[#0E1626] text-white flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-[#B8893A]/20 text-[#D9B96A] shrink-0">
                <ShieldAlert className="w-8 h-8" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-lg text-white mb-1">
                  Evaluate First, Pay Later
                </h4>
                <p className="text-xs sm:text-sm text-slate-300">
                  We maintain a strict zero-advance policy. Meet your security officers on site, inspect their credentials, and confirm complete satisfaction before paying.
                </p>
              </div>
            </div>

            <Link
              to="/contact#booking-form"
              className="shrink-0 px-6 py-3 rounded-xl gold-gradient-bg text-[#0E1626] font-bold text-sm shadow-md hover:brightness-105 transition-all whitespace-nowrap"
            >
              Book Guard Deployment
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection />
    </>
  );
}

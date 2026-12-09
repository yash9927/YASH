// TODO: confirm each person has consented to being listed publicly

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Award, Users, Filter, Phone, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

import SEO from '../components/SEO';
import SectionHeading from '../components/SectionHeading';
import PersonnelCard from '../components/PersonnelCard';
import CTASection from '../components/CTASection';
import { personnel } from '../data/personnel';

export default function Personnel() {
  const [filter, setFilter] = useState('all');

  const filterOptions = [
    { id: 'all', label: 'All Personnel' },
    { id: 'ex-servicemen', label: 'BSF & Army Veterans' },
    { id: 'tactical', label: 'Tactical & Armed PSOs' },
    { id: 'bouncers', label: 'Event Bouncers' }
  ];

  const filteredPersonnel = personnel.filter((person) => {
    if (filter === 'all') return true;
    if (filter === 'ex-servicemen') {
      return person.role.toLowerCase().includes('veteran') || person.role.toLowerCase().includes('ex-serviceman') || person.badge.toLowerCase().includes('bsf');
    }
    if (filter === 'tactical') {
      return person.role.toLowerCase().includes('tactical') || person.weaponLicense.toLowerCase().includes('license') || person.badge.toLowerCase().includes('armed');
    }
    if (filter === 'bouncers') {
      return person.role.toLowerCase().includes('bouncer') || person.id.includes('bouncer');
    }
    return true;
  });

  return (
    <>
      <SEO
        title="Our Security Team & Verified Armed PSOs | Delhi NCR"
        description="Meet our verified security officers, ex-servicemen PSOs with All-India arms permits, tactical bodyguards, and event bouncers ready for immediate deployment in Delhi NCR."
        canonical="/personnel"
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
              <ShieldCheck className="w-4 h-4" />
              <span>100% Police Verified & Licensed Arms Holders</span>
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              Our Security Personnel
            </h1>
            <p className="text-base sm:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Ex-servicemen PSOs, NSG-trained tactical bodyguards, licensed armed gunmen, and physically commanding bouncers for private VIP escort and event security.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Personnel Grid */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Verified Cadre"
            title="Active Roster of Protection Officers"
            subtitle="Click on any officer to request immediate dispatch or specific assignment to your venue in Delhi NCR."
          />

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
            {filterOptions.map((opt) => (
              <button
                key={opt.id}
                onClick={() => setFilter(opt.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  filter === opt.id
                    ? 'gold-gradient-bg text-[#0E1626] shadow-sm'
                    : 'bg-[#F7F8FA] border border-[#E4E7EC] text-slate-600 hover:border-[#B8893A]/40'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPersonnel.map((person, idx) => (
              <PersonnelCard key={person.id} person={person} index={idx} />
            ))}
          </div>

          {/* Verification Protocol Callout */}
          <div className="mt-16 bg-[#FBF6EA] border border-[#B8893A]/40 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-[#B8893A] text-white shrink-0">
                <Award className="w-8 h-8" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-lg text-[#0E1626] mb-1">
                  On-Site Credential Inspection Guarantee
                </h4>
                <p className="text-xs sm:text-sm text-[#4B5563]">
                  Before duties commence, clients are invited to inspect arms licenses, military discharge cards, and state police clearances. No advance payment is ever demanded.
                </p>
              </div>
            </div>

            <a
              href="tel:+919990266712"
              className="shrink-0 px-6 py-3.5 rounded-xl gold-gradient-bg text-[#0E1626] font-bold text-xs sm:text-sm shadow-md hover:brightness-105 transition-all whitespace-nowrap"
            >
              Direct Roster Hotline: 099902 66712
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection />
    </>
  );
}

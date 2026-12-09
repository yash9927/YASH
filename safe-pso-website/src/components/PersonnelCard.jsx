import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Award, ArrowRight, UserCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function PersonnelCard({ person, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group bg-white rounded-2xl overflow-hidden border border-[#E4E7EC] shadow-sm hover:shadow-xl hover:border-[#B8893A]/40 transition-all duration-300 flex flex-col justify-between"
    >
      <div>
        {/* Photo with Badge Overlay */}
        <div className="relative h-64 sm:h-72 overflow-hidden bg-slate-100">
          <img
            src={person.image}
            alt={person.name}
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0E1626]/80 via-transparent to-transparent" />
          
          {/* Badge at top right */}
          <div className="absolute top-3.5 right-3.5">
            <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider bg-[#0E1626]/85 backdrop-blur-xs text-[#D9B96A] border border-[#B8893A]/40 px-3 py-1 rounded-full shadow-sm">
              <ShieldCheck className="w-3 h-3 text-[#D9B96A]" />
              {person.badge}
            </span>
          </div>

          {/* Quick info overlay at bottom of photo */}
          <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white text-xs">
            <span className="flex items-center gap-1 font-medium bg-black/40 backdrop-blur-xs px-2.5 py-1 rounded-md">
              <UserCheck className="w-3.5 h-3.5 text-emerald-400" />
              {person.status}
            </span>
            <span className="bg-black/40 backdrop-blur-xs px-2.5 py-1 rounded-md text-slate-300">
              {person.height}
            </span>
          </div>
        </div>

        {/* Content body */}
        <div className="p-5 sm:p-6">
          <div className="mb-1 text-xs font-semibold uppercase tracking-wider text-[#9C7229]">
            {person.role}
          </div>
          <h3 className="font-serif text-xl font-bold text-[#0E1626] mb-3 group-hover:text-[#B8893A] transition-colors">
            {person.name}
          </h3>

          <p className="text-sm text-[#4B5563] leading-relaxed mb-4">
            {person.bio}
          </p>

          {/* Details specs */}
          <div className="space-y-1.5 pt-3 border-t border-[#E4E7EC] text-xs">
            <div className="flex items-center justify-between py-1">
              <span className="text-slate-400">Weapon Permit:</span>
              <span className="font-semibold text-[#0E1626] text-right">{person.weaponLicense}</span>
            </div>
            <div className="flex items-center justify-between py-1">
              <span className="text-slate-400">Experience:</span>
              <span className="font-semibold text-[#0E1626]">{person.experience}</span>
            </div>
            <div className="flex items-center justify-between py-1">
              <span className="text-slate-400">Specialization:</span>
              <span className="font-semibold text-[#9C7229] text-right">{person.specialization}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Action Footer */}
      <div className="p-5 sm:p-6 pt-0">
        <Link
          to={`/contact?officer=${encodeURIComponent(person.name)}#booking-form`}
          className="w-full text-center py-2.5 rounded-xl border border-[#B8893A]/50 bg-[#FBF6EA] hover:bg-[#B8893A] text-[#9C7229] hover:text-white font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-1.5 shadow-xs"
        >
          <span>Request Personnel Deployment</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </motion.div>
  );
}

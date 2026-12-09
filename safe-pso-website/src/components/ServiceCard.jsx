import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShieldCheck, CheckCircle2, ArrowRight, Shield, Award, Users } from 'lucide-react';

const iconMap = {
  ShieldCheck: ShieldCheck,
  Award: Award,
  Users: Users,
  Shield: Shield
};

export default function ServiceCard({ service, index = 0 }) {
  const IconComponent = iconMap[service.icon] || ShieldCheck;
  const isFeatured = service.badge === 'Most Popular' || service.badge === 'Military Grade';

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`group relative bg-white rounded-2xl p-6 sm:p-7 transition-all duration-300 flex flex-col justify-between border ${
        isFeatured
          ? 'border-[#B8893A]/50 shadow-lg hover:shadow-xl gold-border-glow'
          : 'border-[#E4E7EC] shadow-sm hover:shadow-md hover:border-[#B8893A]/30'
      } hover:-translate-y-1.5`}
    >
      <div>
        {/* Top bar: Badge & Icon */}
        <div className="flex items-center justify-between mb-5">
          <div className="w-12 h-12 rounded-xl bg-[#FBF6EA] border border-[#B8893A]/30 flex items-center justify-center text-[#B8893A] group-hover:bg-[#B8893A] group-hover:text-white transition-colors">
            <IconComponent className="w-6 h-6" />
          </div>

          {service.badge && (
            <span
              className={`text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full ${
                isFeatured
                  ? 'bg-[#B8893A] text-white shadow-xs'
                  : 'bg-[#FBF6EA] text-[#9C7229] border border-[#B8893A]/30'
              }`}
            >
              {service.badge}
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#0E1626] mb-2 group-hover:text-[#9C7229] transition-colors leading-snug">
          <Link to={`/services/${service.slug}`}>{service.title}</Link>
        </h3>

        {/* Short Description */}
        <p className="text-sm text-[#4B5563] leading-relaxed mb-5">
          {service.description}
        </p>

        {/* Pricing tag */}
        <div className="p-3.5 rounded-xl bg-[#F7F8FA] border border-[#E4E7EC] mb-5 flex items-baseline justify-between">
          <div>
            <span className="text-xs text-slate-500 font-medium block">Starting at</span>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-black text-[#0E1626] font-serif">{service.price}</span>
              {service.originalPrice && (
                <span className="text-sm text-slate-400 line-through font-medium">
                  {service.originalPrice}
                </span>
              )}
            </div>
          </div>
          <span className="text-[11px] font-semibold text-[#9C7229] bg-[#FBF6EA] px-2.5 py-1 rounded-md">
            8 Hrs Shift
          </span>
        </div>

        {/* Key Points */}
        <ul className="space-y-2 mb-6">
          {service.keyPoints.slice(0, 3).map((pt, i) => (
            <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-[#4B5563]">
              <CheckCircle2 className="w-4 h-4 text-[#B8893A] shrink-0 mt-0.5" />
              <span>{pt}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Buttons: Book & Learn More */}
      <div className="pt-4 border-t border-[#E4E7EC] flex items-center gap-3">
        <Link
          to={`/services/${service.slug}`}
          className="flex-1 text-center py-2.5 px-3 rounded-xl border border-[#E4E7EC] hover:border-[#B8893A] text-xs sm:text-sm font-semibold text-[#0E1626] hover:text-[#B8893A] transition-colors"
        >
          Details
        </Link>
        <Link
          to={`/contact?service=${service.slug}#booking-form`}
          className="flex-1 text-center py-2.5 px-3 rounded-xl gold-gradient-bg text-[#0E1626] hover:brightness-105 text-xs sm:text-sm font-bold shadow-xs hover:shadow-md transition-all flex items-center justify-center gap-1"
        >
          <span>Book Now</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </motion.div>
  );
}

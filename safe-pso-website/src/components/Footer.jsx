import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Phone, Mail, MapPin, ShieldAlert, Award, Clock, ArrowRight } from 'lucide-react';
import { services } from '../data/services';

export default function Footer() {
  const currentYear = 2026;

  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Our Team', path: '/personnel' },
    { name: 'Google Reviews (951+)', path: '/reviews' },
    { name: 'FAQ', path: '/faq' },
    { name: 'Contact & Booking', path: '/contact' }
  ];

  const primaryAreas = [
    'South Delhi & Central Delhi',
    'Gurgaon (Cyber City & DLF)',
    'Noida & Greater Noida',
    'Ghaziabad & Indirapuram',
    'Faridabad Industrial Belts',
    'Pan-India VIP Interstate Escorts'
  ];

  return (
    <footer className="bg-[#0E1626] text-slate-300 pt-16 pb-24 md:pb-12 border-t border-white/10 relative overflow-hidden">
      {/* Decorative background low-poly mesh */}
      <div className="absolute inset-0 bg-shield-dark-pattern opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Scam alert callout banner */}
        <div className="bg-[#1C2535] border border-[#B8893A]/40 rounded-2xl p-5 mb-14 shadow-xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-start sm:items-center gap-3">
              <span className="p-2.5 rounded-xl bg-[#B8893A]/20 text-[#D9B96A] shrink-0">
                <ShieldAlert className="w-6 h-6" />
              </span>
              <div>
                <h4 className="text-white font-bold text-sm sm:text-base mb-0.5">
                  Official Security Advisory — Strict Zero Advance Payment Policy
                </h4>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  We never ask for any advance payment before staff deployment. Beware of online impostors! Evaluate our personnel’s turnout, firearm licenses, and background papers on-site before paying.
                </p>
              </div>
            </div>
            <a
              href="tel:+918178655049"
              className="shrink-0 px-4 py-2 rounded-xl bg-[#B8893A] hover:bg-[#9C7229] text-[#0E1626] font-bold text-xs sm:text-sm transition-colors whitespace-nowrap shadow-sm"
            >
              Verify Helpline: +91 81786 55049
            </a>
          </div>
        </div>

        {/* Main Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 pb-12 border-b border-white/10">
          {/* Column 1: Brand & Overview */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <img
                src="/images/logo.png"
                alt="Safe PSO Security Services Logo"
                className="h-12 w-auto object-contain"
              />
              <div className="flex flex-col">
                <span className="font-serif text-lg font-bold text-white tracking-wider uppercase leading-tight">
                  SAFE PSO
                </span>
                <span className="text-[10px] font-semibold text-[#D9B96A] uppercase tracking-widest">
                  SECURITY SERVICES
                </span>
              </div>
            </Link>

            <p className="text-sm text-slate-400 leading-relaxed">
              Premier ground-level protection in Delhi NCR. Licensed armed PSOs, honorable ex-servicemen, bodyguards, and elite event bouncers built on discipline, loyalty, and pure trust.
            </p>

            <div className="pt-2">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-[#D9B96A]">
                <Award className="w-4 h-4 text-[#B8893A]" />
                <span>Govt Licensed & 100% Background Verified</span>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-white font-serif font-bold text-base mb-4 flex items-center gap-2">
              <span className="w-1.5 h-4 rounded-full bg-[#B8893A]"></span>
              Quick Navigation
            </h4>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    className="text-slate-400 hover:text-[#D9B96A] transition-colors flex items-center gap-2 group"
                  >
                    <ArrowRight className="w-3.5 h-3.5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-[#B8893A]" />
                    <span>{item.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Security Services */}
          <div>
            <h4 className="text-white font-serif font-bold text-base mb-4 flex items-center gap-2">
              <span className="w-1.5 h-4 rounded-full bg-[#B8893A]"></span>
              Protection Services
            </h4>
            <ul className="space-y-2.5 text-sm">
              {services.map((svc) => (
                <li key={svc.slug}>
                  <Link
                    to={`/services/${svc.slug}`}
                    className="text-slate-400 hover:text-[#D9B96A] transition-colors block"
                  >
                    <div className="font-medium text-slate-300 hover:text-[#D9B96A]">{svc.title}</div>
                    <span className="text-xs text-[#B8893A]">{svc.price} / 8hr shift</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Operations Desk */}
          <div>
            <h4 className="text-white font-serif font-bold text-base mb-4 flex items-center gap-2">
              <span className="w-1.5 h-4 rounded-full bg-[#B8893A]"></span>
              24/7 Operations Desk
            </h4>
            <ul className="space-y-3.5 text-sm text-slate-300">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#B8893A] shrink-0 mt-1" />
                <span>New Delhi, Delhi NCR, India (28.6037° N, 77.3046° E)</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#B8893A] shrink-0 mt-1" />
                <div>
                  <a href="tel:+919990266712" className="block text-white font-semibold hover:text-[#D9B96A]">
                    +91 99902 66712 (Urgent Booking)
                  </a>
                  <a href="tel:+918178655049" className="text-xs text-slate-400 hover:text-[#D9B96A]">
                    +91 81786 55049 (Official Helpline)
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#B8893A] shrink-0" />
                <a
                  href="mailto:safeservices.delhi@gmail.com"
                  className="hover:text-[#D9B96A] break-all text-xs sm:text-sm"
                >
                  safeservices.delhi@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-[#B8893A] shrink-0" />
                <span className="text-xs text-emerald-400 font-medium">24 Hours / 7 Days On Call Deployment</span>
              </li>
            </ul>

            {/* Areas covered quick tag list */}
            <div className="mt-5 pt-4 border-t border-white/10">
              <p className="text-xs text-slate-400 uppercase tracking-wider mb-2 font-semibold">Service Coverage:</p>
              <div className="flex flex-wrap gap-1.5">
                {['Delhi', 'Gurgaon', 'Noida', 'Gr. Noida', 'Ghaziabad', 'Faridabad'].map((c) => (
                  <span key={c} className="text-[11px] bg-white/5 px-2 py-0.5 rounded text-slate-300 border border-white/10">
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Legal */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {currentYear} Safe PSO Bouncer Services. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-[#D9B96A] transition-colors">
              Privacy Policy
            </Link>
            <span>•</span>
            <Link to="/terms-and-conditions" className="hover:text-[#D9B96A] transition-colors">
              Terms & Conditions
            </Link>
            <span>•</span>
            <Link to="/faq" className="hover:text-[#D9B96A] transition-colors">
              FAQ
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

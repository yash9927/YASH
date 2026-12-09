import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, ChevronRight, ArrowUp } from 'lucide-react';
import { contactInfo, securityServices } from '../../data/siteData';
import logo from '../../assets/logo.png';

// Explicitly mapping links to ensure they match your App.jsx routes perfectly
const quickLinks = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Gallery', path: '/gallery' },
  { name: "FAQ's", path: '/faq' },
  { name: 'Contact Us', path: '/contact' }
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="relative overflow-hidden bg-[#081426] pt-20 pb-8 text-white border-t border-slate-800">
      {/* Subtle Background Glow */}
      <div className="pointer-events-none absolute left-0 top-0 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#169DD7] opacity-[0.03] blur-[120px]" />

      <div className="container relative z-10 mx-auto px-4 md:px-6">

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">

          {/* Column 1: Brand & About */}
          <div className="lg:col-span-4 pr-0 lg:pr-8">
            <Link to="/" className="inline-block bg-white p-3.5 rounded-2xl mb-6 shadow-lg">
              <img src={logo} alt="Iron Lock Security" className="h-10 sm:h-12 w-auto object-contain" />
            </Link>
            <p className="text-slate-400 font-medium leading-relaxed mb-8 max-w-sm text-[14.5px]">
              Dedicated to providing reliable, professional, and customized security and manpower solutions built on integrity and excellence.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="text-white font-bold mb-6 uppercase tracking-[0.15em] text-[12px]">Company</h4>
            <ul className="space-y-3.5">
              {quickLinks.map((item, i) => (
                <li key={i}>
                  <Link
                    to={item.path}
                    className="group flex items-center text-[14px] font-medium text-slate-400 transition-colors hover:text-[#169DD7]"
                  >
                    <ChevronRight className="w-4 h-4 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all text-[#169DD7]" />
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Security Services */}
          <div className="lg:col-span-3">
            <h4 className="text-white font-bold mb-6 uppercase tracking-[0.15em] text-[12px]">Security Services</h4>
            <ul className="space-y-3.5">
              {securityServices.slice(0, 5).map((service, i) => (
                <li key={i}>
                  <Link
                    to="/services"
                    className="group flex items-center text-[14px] font-medium text-slate-400 transition-colors hover:text-[#169DD7] truncate"
                  >
                    <ChevronRight className="w-4 h-4 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all text-[#169DD7] shrink-0" />
                    <span className="truncate">{service}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div className="lg:col-span-3">
            <h4 className="text-white font-bold mb-6 uppercase tracking-[0.15em] text-[12px]">Contact Info</h4>
            <ul className="space-y-5 text-slate-400 text-[14px] font-medium">
              <li className="flex items-start gap-3.5">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#169DD7]/10">
                  <MapPin className="w-4 h-4 text-[#169DD7]" />
                </div>
                <span className="leading-relaxed pt-1.5">{contactInfo.address}</span>
              </li>
              <li className="flex items-center gap-3.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#169DD7]/10">
                  <Phone className="w-4 h-4 text-[#169DD7]" />
                </div>
                <a href={`tel:${contactInfo.phone}`} className="hover:text-[#169DD7] transition-colors">{contactInfo.phone}</a>
              </li>
              <li className="flex items-center gap-3.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#169DD7]/10">
                  <Mail className="w-4 h-4 text-[#169DD7]" />
                </div>
                <a href={`mailto:${contactInfo.email}`} className="hover:text-[#169DD7] transition-colors">{contactInfo.email}</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar with Integrated Scroll to Top */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-slate-500 text-[13px] font-medium text-center md:text-left">
            &copy; {currentYear} Iron Lock Security And Manpower Services. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-6 text-[13px] text-slate-500 font-medium">
              <Link to="#" className="hover:text-[#169DD7] transition-colors">Privacy Policy</Link>
              <Link to="#" className="hover:text-[#169DD7] transition-colors">Terms of Service</Link>
            </div>

            {/* Elegant Back to Top Button */}
            <button
              onClick={scrollToTop}
              className="group flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 border border-white/10 text-slate-400 transition-all duration-300 hover:bg-[#169DD7] hover:border-[#169DD7] hover:text-white hover:shadow-[0_0_20px_rgba(22,157,215,0.3)] ml-2"
              aria-label="Scroll to top"
            >
              <ArrowUp className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-1" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
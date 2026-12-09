import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Phone, Shield, Menu, X, ArrowRight, Clock, Award } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Our Team', path: '/personnel' },
    { name: 'Reviews', path: '/reviews' },
    { name: 'FAQ', path: '/faq' },
    { name: 'Contact', path: '/contact' }
  ];

  // If we're on the home page and not scrolled, navbar is dark translucent
  const isDarkTransparent = isHomePage && !isScrolled;

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md py-2.5 border-b border-[#E4E7EC]'
          : isHomePage
          ? 'bg-[#0E1626]/85 backdrop-blur-sm py-4 border-b border-white/10'
          : 'bg-white shadow-sm py-3 border-b border-[#E4E7EC]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo & Brand Name */}
          <Link to="/" className="flex items-center gap-3 group focus:outline-none">
            <img
              src="/images/logo.png"
              alt="Safe PSO Security Services Logo"
              className="h-10 sm:h-12 w-auto object-contain transition-transform group-hover:scale-105"
            />
            <div className="flex flex-col">
              <span
                className={`font-serif text-base sm:text-lg font-bold tracking-wider uppercase leading-tight ${
                  isDarkTransparent ? 'text-white' : 'text-[#0E1626]'
                }`}
              >
                SAFE PSO
              </span>
              <span
                className={`text-[10px] font-semibold tracking-widest uppercase ${
                  isDarkTransparent ? 'text-[#D9B96A]' : 'text-[#9C7229]'
                }`}
              >
                SECURITY SERVICES
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors relative py-1 hover:text-[#B8893A] ${
                    isActive
                      ? 'text-[#B8893A] font-semibold'
                      : isDarkTransparent
                      ? 'text-slate-200'
                      : 'text-[#1C2535]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.name}
                    {isActive && (
                      <motion.span
                        layoutId="navUnderline"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#B8893A] rounded-full"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Right CTA: Call info & Book Now */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="tel:+919990266712"
              className={`flex items-center gap-2 text-sm font-semibold transition-colors px-3 py-1.5 rounded-lg ${
                isDarkTransparent
                  ? 'text-white hover:text-[#D9B96A]'
                  : 'text-[#0E1626] hover:text-[#B8893A]'
              }`}
            >
              <span className="w-8 h-8 rounded-full bg-[#B8893A]/20 flex items-center justify-center text-[#B8893A]">
                <Phone className="w-4 h-4" />
              </span>
              <div className="flex flex-col text-left">
                <span className="text-[10px] uppercase tracking-wider text-slate-400">24/7 Deployment</span>
                <span className="text-xs sm:text-sm font-bold">+91 99902 66712</span>
              </div>
            </a>

            <Link
              to="/contact#booking-form"
              className="gold-gradient-bg text-[#0E1626] hover:brightness-105 font-bold text-xs sm:text-sm px-4 py-2.5 rounded-xl shadow-sm hover:shadow-md transition-all flex items-center gap-1.5"
            >
              <span>Book Now</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center gap-2">
            <a
              href="tel:+919990266712"
              className="p-2 rounded-lg bg-[#B8893A]/10 text-[#B8893A] hover:bg-[#B8893A]/20 sm:hidden"
              aria-label="Call direct"
            >
              <Phone className="w-4 h-4" />
            </a>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-lg transition-colors ${
                isDarkTransparent
                  ? 'text-white hover:bg-white/10'
                  : 'text-[#0E1626] hover:bg-slate-100'
              }`}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Slide-In Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-xs z-40 lg:hidden"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed top-0 right-0 bottom-0 w-[85%] max-w-sm bg-white shadow-2xl z-50 flex flex-col p-6 overflow-y-auto"
            >
              <div className="flex items-center justify-between pb-4 border-b border-[#E4E7EC]">
                <div className="flex items-center gap-2">
                  <img src="/images/logo.png" alt="Safe PSO" className="h-9 w-auto" />
                  <div className="flex flex-col">
                    <span className="font-serif font-bold text-[#0E1626] text-sm leading-tight">SAFE PSO</span>
                    <span className="text-[9px] font-semibold text-[#9C7229] uppercase tracking-wider">SECURITY SERVICES</span>
                  </div>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Mobile Links */}
              <div className="flex flex-col gap-1 py-6">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.name}
                    to={link.path}
                    className={({ isActive }) =>
                      `px-3 py-2.5 rounded-lg text-base font-medium transition-colors flex items-center justify-between ${
                        isActive
                          ? 'bg-[#FBF6EA] text-[#9C7229] font-bold'
                          : 'text-[#1C2535] hover:bg-slate-50'
                      }`
                    }
                  >
                    <span>{link.name}</span>
                    <ArrowRight className="w-4 h-4 opacity-50" />
                  </NavLink>
                ))}
              </div>

              {/* Mobile CTA info box */}
              <div className="mt-auto pt-4 border-t border-[#E4E7EC] space-y-3">
                <div className="bg-[#F7F8FA] p-3.5 rounded-xl border border-[#E4E7EC]">
                  <p className="text-xs text-slate-500 flex items-center gap-1.5 mb-1">
                    <Clock className="w-3.5 h-3.5 text-[#B8893A]" /> 2-Hour Deployment Across NCR
                  </p>
                  <a
                    href="tel:+919990266712"
                    className="text-sm font-bold text-[#0E1626] flex items-center gap-2 hover:text-[#B8893A]"
                  >
                    <Phone className="w-4 h-4 text-[#B8893A]" /> +91 99902 66712
                  </a>
                </div>

                <Link
                  to="/contact#booking-form"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full gold-gradient-bg text-[#0E1626] font-bold py-3 rounded-xl shadow-md text-center block text-sm"
                >
                  Request Security Now
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}

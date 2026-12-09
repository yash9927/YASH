import { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { navigationLinks } from '../../data/siteData';
import BrandLogo from '../ui/BrandLogo';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, []);

  return (
    <header 
      className={`fixed top-0 w-full z-50 transition-all duration-300 bg-white ${
        scrolled ? 'shadow-sm border-b border-vertex-light-gray py-3 lg:py-4' : 'py-4 lg:py-6 border-b border-transparent'
      }`}
    >
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex items-center justify-between">
          <Link to="/" className="relative z-50 flex items-center gap-2 outline-none focus-visible:ring-2 focus-visible:ring-vertex-primary rounded">
            <BrandLogo />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6">
            <ul className="flex items-center gap-8">
              {navigationLinks.map((link) => (
                <li key={link.path}>
                  <NavLink
                    to={link.path}
                    className={({ isActive }) => `
                      relative text-[15px] font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-vertex-primary rounded px-1 py-1
                      ${isActive ? 'text-vertex-primary' : 'text-vertex-charcoal hover:text-vertex-primary'}
                    `}
                  >
                    {({ isActive }) => (
                      <>
                        {link.name}
                        {isActive && (
                          <motion.div
                            layoutId="navbar-indicator"
                            className="absolute -bottom-1 left-0 right-0 h-[2px] bg-vertex-primary"
                            initial={false}
                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                          />
                        )}
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
            <Link 
              to="/contact" 
              className="flex items-center gap-2 bg-vertex-primary text-white px-6 py-2.5 rounded-full font-medium hover:bg-vertex-dark transition-colors outline-none focus-visible:ring-2 focus-visible:ring-vertex-dark focus-visible:ring-offset-2"
            >
              Send an Enquiry
            </Link>
          </nav>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden relative z-50 p-2 -mr-2 text-vertex-charcoal outline-none focus-visible:ring-2 focus-visible:ring-vertex-primary rounded"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu" aria-expanded={isOpen}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-white pt-24 px-6 lg:hidden overflow-y-auto"
          >
            <nav className="flex flex-col gap-6">
              <ul className="flex flex-col gap-4">
                {navigationLinks.map((link) => (
                  <li key={link.path}>
                    <NavLink
                      to={link.path}
                      onClick={() => setIsOpen(false)}
                      className={({ isActive }) => `
                        block text-2xl font-semibold transition-colors
                        ${isActive ? 'text-vertex-primary' : 'text-vertex-charcoal'}
                      `}
                    >
                      {link.name}
                    </NavLink>
                  </li>
                ))}
              </ul>
              <div className="pt-8 border-t border-vertex-light-gray mt-4">
                <Link
                  to="/contact"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-between bg-vertex-primary text-white px-6 py-4 rounded-xl font-medium hover:bg-vertex-dark transition-colors"
                >
                  <span>Send an Enquiry</span>
                  <ArrowRight size={20} />
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

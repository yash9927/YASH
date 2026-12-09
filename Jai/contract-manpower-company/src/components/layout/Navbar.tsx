import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MapPin, Phone, Search, ChevronDown, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import JMCLogo from '../../assets/JMC.png';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    {
      name: 'Services',
      path: '/services',
      hasDropdown: true,
      dropdownItems: [
        { name: 'Manpower Supply', path: '/services/manpower' },
        { name: 'Corporate Services', path: '/services/corporate' },
        { name: 'Industrial Support', path: '/services/industrial' },
      ],
    },
    { name: 'Industries', path: '/industries' },
    { name: 'Workforce', path: '/workforce-solutions' },
    { name: 'Process', path: '/compliance' },
    {
      name: 'Resources',
      path: '/resources',
      hasDropdown: true,
      dropdownItems: [
        { name: 'Blog', path: '/resources/blog' },
        { name: 'Guides', path: '/resources/guides' },
        { name: 'FAQ', path: '/resources/faq' },
      ],
    },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'shadow-xl' : ''
      }`}
    >
      <div className="bg-background border-b border-border py-2 md:py-3 px-4 sm:px-8 lg:px-12 relative z-20">
        <div className="flex items-center justify-between max-w-[1440px] mx-auto">
          <div className="flex items-center space-x-6 text-sm text-foreground w-1/3">
            <div className="flex items-center">
              <MapPin className="w-5 h-5 mr-2 text-accent" />
              <span className="font-medium">Pune</span>
            </div>
            <a href="tel:08048036467" className="flex items-center hover:text-accent transition-colors font-medium">
              <Phone className="w-5 h-5 mr-2 text-accent" />
              <span>08048036467</span>
            </a>
          </div>

          <div className="w-1/3 flex justify-center relative h-10 sm:h-12 lg:h-14">
            <Link to="/" className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50">
              <img 
                src={JMCLogo} 
                alt="Jay Mata Di Corporate Logo" 
                className="h-[75px] sm:h-[95px] lg:h-[115px] w-auto max-w-none object-contain drop-shadow-md origin-center" 
              />
            </Link>
          </div>

          <div className="flex items-center justify-end space-x-5 w-1/3">
            <button className="p-2 text-foreground hover:text-accent focus:outline-none transition-colors">
              <Search className="w-5 h-5 lg:w-6 lg:h-6" />
            </button>
            <Link
              to="/request-manpower"
              className="bg-primary text-white text-xs font-bold px-6 py-2.5 rounded-md hover:bg-secondary transition-colors uppercase tracking-wider hidden lg:block shadow-sm"
            >
              REQUEST MANPOWER
            </Link>
            <button
              className="lg:hidden p-2 text-foreground focus:outline-none"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      <div className="bg-primary py-2.5 px-4 sm:px-8 lg:px-12 hidden lg:block border-t border-secondary relative z-10 shadow-md">
        <div className="flex items-center justify-center space-x-1 max-w-[1440px] mx-auto">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            const commonClasses = "text-sm font-semibold transition-colors flex items-center tracking-wide";
            const pillClasses = "bg-background text-primary rounded-full px-5 py-1.5 shadow-sm";
            const defaultClasses = "text-white hover:text-accent px-4 py-1.5";

            return (
              <div key={link.name} className="relative group">
                <Link
                  to={link.path}
                  className={`${commonClasses} ${isActive ? pillClasses : defaultClasses}`}
                >
                  {link.name}
                  {link.hasDropdown && (
                    <ChevronDown className="w-4 h-4 ml-1.5" />
                  )}
                </Link>

                {link.hasDropdown && (
                  <div className="absolute top-full left-0 mt-1 w-56 bg-background border border-border rounded-md shadow-2xl opacity-0 group-hover:opacity-100 group-hover:translate-y-0 translate-y-2 transition-all duration-300 z-50 pointer-events-none group-hover:pointer-events-auto">
                    <div className="py-2">
                      {link.dropdownItems.map((item) => (
                        <Link
                          key={item.name}
                          to={item.path}
                          className="block px-5 py-2.5 text-sm font-medium text-foreground hover:bg-soft hover:text-accent transition-colors"
                        >
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-primary border-t border-secondary overflow-hidden shadow-xl relative z-10"
          >
            <div className="px-4 py-6 flex flex-col space-y-3">
              {navLinks.map((link) => (
                <div key={link.name}>
                  <Link
                    to={link.path}
                    className={`text-base font-semibold block transition-colors ${
                      location.pathname === link.path ? 'text-accent' : 'text-white'
                    }`}
                  >
                    {link.name}
                  </Link>
                  {link.hasDropdown && (
                    <div className="pl-4 pt-2 flex flex-col space-y-2">
                      {link.dropdownItems.map((item) => (
                        <Link
                          key={item.name}
                          to={item.path}
                          className="text-sm font-medium text-white/80 hover:text-accent transition-colors"
                        >
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="pt-5 mt-3 border-t border-secondary">
                <Link
                  to="/request-manpower"
                  className="bg-accent text-white text-center w-full block font-bold px-6 py-3.5 rounded-md hover:opacity-90 transition-opacity uppercase tracking-wider shadow-md"
                >
                  REQUEST MANPOWER
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
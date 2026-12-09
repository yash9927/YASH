import { useEffect, useId, useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Mail, Menu, Phone, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import companyInfo from '../../data/companyInfo';

const navLinks = [
  { name: 'Home', path: '/' }, { name: 'About', path: '/about' },
  { name: 'Services', path: '/services' }, { name: 'Service Area', path: '/locations' },
  { name: 'Projects', path: '/clients' }, { name: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const mobileMenuId = useId();

  useEffect(() => setMobileMenuOpen(false), [location]);
  useEffect(() => {
    if (!mobileMenuOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event) => { if (event.key === 'Escape') setMobileMenuOpen(false); };
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);
    return () => { document.body.style.overflow = previousOverflow; document.removeEventListener('keydown', handleKeyDown); };
  }, [mobileMenuOpen]);

  const navLinkClass = ({ isActive }) => `relative flex min-h-14 items-center px-3 font-body text-sm font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-inset ${isActive ? 'bg-white/5 text-orange after:scale-x-100' : 'text-white hover:text-orange after:scale-x-0 hover:after:scale-x-100'} after:absolute after:inset-x-0 after:bottom-0 after:h-[3px] after:origin-center after:bg-orange after:transition-transform after:duration-200`;

  return (
    <header className="contents">
      <div className="border-b border-navy/10 bg-white">
        <div className="mx-auto flex h-28 max-w-6xl items-center justify-between gap-5 px-4 sm:px-6 lg:h-32 lg:px-8">
          <Link to="/" className="flex h-20 w-56 flex-shrink-0 items-center justify-start overflow-hidden rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-offset-4 lg:h-24 lg:w-[310px]" aria-label="Ayush Enterprises home">
            <img src="/Ayush.png" alt="Ayush Enterprises Logo" width="2109" height="746" className="h-auto w-full max-w-[235px] object-contain sm:max-w-[270px] lg:max-w-[300px]" />
          </Link>
          <div className="hidden items-center gap-7 lg:flex xl:gap-10">
            <a href={`mailto:${companyInfo.contact.email}`} className="group flex items-center gap-3 text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-offset-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-lightgray text-orange"><Mail size={20} aria-hidden="true" /></span>
              <span><span className="block text-xs text-navy/60">Email us</span><span className="font-body text-sm font-semibold group-hover:text-orange">{companyInfo.contact.email}</span></span>
            </a>
            <a href={`tel:+91${companyInfo.contact.phones[0]}`} className="group flex items-center gap-3 text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-offset-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-lightgray text-orange"><Phone size={20} aria-hidden="true" /></span>
              <span><span className="block text-xs text-navy/60">Call us</span><span className="font-body text-sm font-semibold group-hover:text-orange">{companyInfo.contact.phones.join(', ')}</span></span>
            </a>
            <Link to="/contact" className="rounded-lg bg-orange px-6 py-3 font-body text-sm font-semibold text-white transition-colors hover:bg-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-offset-4">Get in Touch</Link>
          </div>
        </div>
      </div>
      <div className="sticky top-0 z-50 border-b border-orange/30 bg-navy shadow-md">
        <div className="mx-auto flex min-h-14 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <nav aria-label="Primary navigation" className="hidden w-full items-center justify-center gap-8 lg:flex xl:gap-12">
            {navLinks.map((link) => <NavLink key={link.name} to={link.path} className={navLinkClass}>{link.name}</NavLink>)}
          </nav>
          <span className="font-heading text-sm font-bold text-white lg:hidden">Navigation</span>
          <button type="button" onClick={() => setMobileMenuOpen(true)} className="rounded-md p-2 text-white transition-colors hover:bg-white/10 hover:text-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange lg:hidden" aria-label="Open navigation menu" aria-expanded={mobileMenuOpen} aria-controls={mobileMenuId}><Menu size={28} aria-hidden="true" /></button>
        </div>
      </div>
      <AnimatePresence>
        {mobileMenuOpen && <>
          <motion.button type="button" aria-label="Close navigation menu" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[60] bg-navy/60 backdrop-blur-sm lg:hidden" onClick={() => setMobileMenuOpen(false)} />
          <motion.div id={mobileMenuId} role="dialog" aria-modal="true" aria-label="Navigation menu" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 26, stiffness: 220 }} className="fixed right-0 top-0 z-[70] flex h-dvh w-[min(85vw,24rem)] flex-col overflow-x-hidden bg-navy shadow-2xl lg:hidden">
            <div className="flex items-center justify-between border-b border-white/10 p-6"><span className="font-heading text-xl font-bold text-white">Menu</span><button type="button" autoFocus onClick={() => setMobileMenuOpen(false)} className="rounded-full bg-white/10 p-2 text-white transition-colors hover:text-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange" aria-label="Close menu"><X size={24} aria-hidden="true" /></button></div>
            <nav aria-label="Mobile navigation" className="flex flex-1 flex-col gap-2 overflow-y-auto p-6">{navLinks.map((link) => <NavLink key={link.name} to={link.path} className={({ isActive }) => `border-l-[3px] px-4 py-3 font-heading text-lg font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-inset ${isActive ? 'border-orange bg-white/5 text-orange' : 'border-transparent text-white hover:border-orange hover:bg-white/5 hover:text-orange'}`}>{link.name}</NavLink>)}</nav>
            <div className="border-t border-white/10 bg-navy p-6"><Link to="/contact" className="flex w-full items-center justify-center rounded-xl bg-orange px-5 py-3.5 font-body font-bold text-white transition-colors hover:bg-white hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-navy">Get in Touch</Link></div>
          </motion.div>
        </>}
      </AnimatePresence>
    </header>
  );
}

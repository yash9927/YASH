import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { SITE_CONFIG } from '../../config/site';

export function Header() {
  const { pathname } = useLocation();
  const isProjectDetail = pathname.startsWith('/projects/') || pathname.startsWith('/work/');
  const { scrollYProgress } = useScroll();
  const reduceMotion = useReducedMotion();
  const progress = useSpring(scrollYProgress, { stiffness: 180, damping: 28 });
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  const [dark, setDark] = useState(false);

  // Filter navigation items for the header (skip Home for desktop nav row)
  const navItems = SITE_CONFIG.navItems.filter((item) => item.path !== '/' && item.path !== '/services');

  // Track active section on homepage via IntersectionObserver, or by pathname on subpages
  useEffect(() => {
    if (pathname !== '/') {
      if (pathname === '/about') setActive('about');
      else if (pathname === '/experience') setActive('experience');
      else if (pathname === '/projects' || isProjectDetail) setActive('work');
      else if (pathname === '/skills') setActive('skills');
      else if (pathname === '/contact') setActive('contact');
      else setActive('');
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            if (SITE_CONFIG.navItems.some((item) => item.id === e.target.id)) {
              setActive(e.target.id);
            }
            setDark((e.target as HTMLElement).dataset.theme === 'dark');
          }
        });
      },
      { rootMargin: '-20% 0px -70%' },
    );

    document.querySelectorAll<HTMLElement>('[data-theme]').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname, isProjectDetail]);

  // Handle escape key and body overflow when mobile nav is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    if (open) addEventListener('keydown', closeOnEscape);
    return () => {
      removeEventListener('keydown', closeOnEscape);
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header className={`site-header ${dark || open || isProjectDetail ? 'on-dark' : ''}`}>
      <motion.div className="scroll-progress" style={{ scaleX: progress }} />
      <div className="nav-shell">
        <Link
          to="/"
          className="wordmark"
          onClick={() => setOpen(false)}
          aria-label="Yash Pratap Singh — Home"
        >
          YPS<span>/</span>LAB
        </Link>

        {/* Crawlable Desktop Navigation using real Link elements */}
        <nav className="desktop-nav" aria-label="Primary">
          {navItems.map((item, i) => (
            <Link
              key={item.path}
              to={item.path}
              className={`nav-link ${active === item.id ? 'active' : ''}`}
              aria-current={active === item.id ? 'page' : undefined}
            >
              <span>{item.label}</span>
              <span>{item.label}</span>
              <i>0{i + 1}</i>
            </Link>
          ))}
        </nav>

        {/* Crawlable Contact CTA Link */}
        <Link
          to="/contact"
          className="magnetic-cta"
          onClick={() => setOpen(false)}
          aria-label="Contact Yash Pratap Singh"
        >
          <span>LET’S TALK</span>
          <i>↗</i>
        </Link>

        {/* Mobile menu trigger button */}
        <button
          className="menu-button"
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {/* Crawlable Mobile Navigation overlay */}
      <AnimatePresence>
        {open && (
          <motion.nav
            className="mobile-nav"
            aria-label="Mobile"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: reduceMotion ? 0 : 0.55, ease: [0.76, 0, 0.24, 1] }}
          >
            {SITE_CONFIG.navItems.map((item, i) => (
              <motion.div
                key={item.path}
                initial={{ y: 45, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: reduceMotion ? 0 : 0.12 + i * 0.055 }}
              >
                <Link
                  to={item.path}
                  onClick={() => setOpen(false)}
                  className="mobile-nav-link"
                  aria-current={active === item.id ? 'page' : undefined}
                >
                  <small>0{i + 1}</small>
                  {item.label}
                  <span>↗</span>
                </Link>
              </motion.div>
            ))}
            <p>
              {SITE_CONFIG.name.toUpperCase()}
              <br />
              {SITE_CONFIG.role.toUpperCase()}
            </p>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

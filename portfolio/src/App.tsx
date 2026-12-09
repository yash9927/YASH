import { lazy, Suspense, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { LoadingScreen } from './components/LoadingScreen';
import HomePage from './pages/HomePage';

const AboutPage = lazy(() => import('./pages/AboutPage'));
const ExperiencePage = lazy(() => import('./pages/ExperiencePage'));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));
const ProjectPage = lazy(() => import('./pages/ProjectPage'));
const SkillsPage = lazy(() => import('./pages/SkillsPage'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

function PointerGlow() {
  useEffect(() => {
    const finePointer = matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)');
    if (!finePointer.matches) return;
    let frame = 0;
    let x = 0;
    let y = 0;
    const update = () => {
      document.documentElement.style.setProperty('--pointer-x', `${x}px`);
      document.documentElement.style.setProperty('--pointer-y', `${y}px`);
      frame = 0;
    };
    const move = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
      if (!frame) frame = requestAnimationFrame(update);
    };
    addEventListener('pointermove', move, { passive: true });
    document.body.classList.add('has-pointer-glow');
    return () => {
      removeEventListener('pointermove', move);
      if (frame) cancelAnimationFrame(frame);
      document.body.classList.remove('has-pointer-glow');
    };
  }, []);
  return null;
}

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      scrollTo(0, 0);
      return;
    }
    const scrollToHash = () => document.querySelector(hash)?.scrollIntoView();
    let secondFrame = 0;
    const firstFrame = requestAnimationFrame(() => {
      secondFrame = requestAnimationFrame(scrollToHash);
    });
    const fallback = setTimeout(scrollToHash, 600);
    addEventListener('yps:scroll-ready', scrollToHash);
    return () => {
      cancelAnimationFrame(firstFrame);
      if (secondFrame) cancelAnimationFrame(secondFrame);
      clearTimeout(fallback);
      removeEventListener('yps:scroll-ready', scrollToHash);
    };
  }, [pathname, hash]);
  return null;
}

export default function App() {
  const location = useLocation();
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <LoadingScreen />
      <PointerGlow />
      <ScrollManager />
      <Header />
      <AnimatePresence mode="wait">
        <motion.div
          key={location.pathname}
          initial={false}
          animate={{ opacity: 1 }}
          exit={{ opacity: 1 }}
        >
          <Suspense fallback={<div className="route-loading">Loading content…</div>}>
            <Routes location={location}>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/experience" element={<ExperiencePage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/projects/:slug" element={<ProjectPage />} />
              {/* Backward compatibility aliases */}
              <Route path="/work" element={<ProjectsPage />} />
              <Route path="/work/:slug" element={<ProjectPage />} />
              <Route path="/skills" element={<SkillsPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/capabilities" element={<ServicesPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
          <Footer />
          <motion.div
            className="route-curtain"
            initial={{ scaleY: 1 }}
            animate={{ scaleY: 0 }}
            exit={{ scaleY: 1 }}
            transition={{ duration: 0.62, ease: [0.76, 0, 0.24, 1] }}
            aria-hidden="true"
          >
            <span>YPS / ARCHITECTURE</span>
          </motion.div>
        </motion.div>
      </AnimatePresence>
    </>
  );
}

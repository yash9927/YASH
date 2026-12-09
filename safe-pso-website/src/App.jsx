import React, { Suspense, lazy } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

import ScamAlertBar from './components/ScamAlertBar';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import CallButton from './components/CallButton';
import ScrollToTop from './components/ScrollToTop';
import PageTransition from './components/PageTransition';

// Lazy-load page components for optimal performance & code splitting
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Services = lazy(() => import('./pages/Services'));
const ServiceDetail = lazy(() => import('./pages/ServiceDetail'));
const Personnel = lazy(() => import('./pages/Personnel'));
const Reviews = lazy(() => import('./pages/Reviews'));
const FAQ = lazy(() => import('./pages/FAQ'));
const Contact = lazy(() => import('./pages/Contact'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const Terms = lazy(() => import('./pages/Terms'));

function PageLoader() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center bg-white">
      <div className="relative flex items-center justify-center">
        <div className="w-12 h-12 rounded-full border-2 border-[#B8893A]/20 border-t-[#B8893A] animate-spin" />
        <img
          src="/images/logo.png"
          alt="Safe PSO Loading"
          className="w-6 h-6 object-contain absolute opacity-70"
        />
      </div>
      <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-slate-400">
        Loading Safe PSO Security...
      </p>
    </div>
  );
}

export default function App() {
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#4B5563] selection:bg-[#B8893A]/20 selection:text-[#0E1626]">
      {/* Scroll restoration & back to top */}
      <ScrollToTop />

      {/* Top Scam Alert Bar */}
      <ScamAlertBar />

      {/* Sticky Navbar */}
      <Navbar />

      {/* Main Content with Route Transitions & Suspense */}
      <main className="flex-grow">
        <Suspense fallback={<PageLoader />}>
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route
                path="/"
                element={
                  <PageTransition>
                    <Home />
                  </PageTransition>
                }
              />
              <Route
                path="/about"
                element={
                  <PageTransition>
                    <About />
                  </PageTransition>
                }
              />
              <Route
                path="/services"
                element={
                  <PageTransition>
                    <Services />
                  </PageTransition>
                }
              />
              <Route
                path="/services/:slug"
                element={
                  <PageTransition>
                    <ServiceDetail />
                  </PageTransition>
                }
              />
              <Route
                path="/personnel"
                element={
                  <PageTransition>
                    <Personnel />
                  </PageTransition>
                }
              />
              <Route
                path="/reviews"
                element={
                  <PageTransition>
                    <Reviews />
                  </PageTransition>
                }
              />
              <Route
                path="/faq"
                element={
                  <PageTransition>
                    <FAQ />
                  </PageTransition>
                }
              />
              <Route
                path="/contact"
                element={
                  <PageTransition>
                    <Contact />
                  </PageTransition>
                }
              />
              <Route
                path="/privacy-policy"
                element={
                  <PageTransition>
                    <PrivacyPolicy />
                  </PageTransition>
                }
              />
              <Route
                path="/terms-and-conditions"
                element={
                  <PageTransition>
                    <Terms />
                  </PageTransition>
                }
              />
              {/* Fallback */}
              <Route
                path="*"
                element={
                  <PageTransition>
                    <Home />
                  </PageTransition>
                }
              />
            </Routes>
          </AnimatePresence>
        </Suspense>
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Elements */}
      <WhatsAppButton />
      <CallButton />
    </div>
  );
}

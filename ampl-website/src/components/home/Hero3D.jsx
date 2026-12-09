import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const HERO_IMAGES = [
  'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=2000',
  'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=2000',
  'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&q=80&w=2000',
  'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&q=80&w=2000',
  'https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?auto=format&fit=crop&q=80&w=2000',
];

export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();
  const showSlide = useCallback((index) => setCurrentIndex((index + HERO_IMAGES.length) % HERO_IMAGES.length), []);

  useEffect(() => {
    if (paused || reduceMotion) return undefined;
    const timer = window.setInterval(() => setCurrentIndex((index) => (index + 1) % HERO_IMAGES.length), 6000);
    return () => window.clearInterval(timer);
  }, [paused, reduceMotion]);

  return (
    <section aria-roledescription="carousel" aria-label="AMPL highlights" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocusCapture={() => setPaused(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false); }} className="group relative isolate flex min-h-[34rem] w-full min-w-0 items-center justify-center overflow-hidden bg-navy px-3 py-14 sm:min-h-[38rem] sm:px-8 lg:min-h-[calc(100svh-11.5rem)] lg:max-h-[50rem] lg:py-16">
      <div className="absolute inset-0" aria-live="polite">
        <AnimatePresence initial={false} mode="sync">
          <motion.img key={currentIndex} src={HERO_IMAGES[currentIndex]} alt="Manpower and Corporate Workforce" width="2000" height="1125" loading={currentIndex === 0 ? 'eager' : 'lazy'} fetchPriority={currentIndex === 0 ? 'high' : 'auto'} initial={{ opacity: 0, scale: reduceMotion ? 1 : 1.025 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduceMotion ? 0 : 0.8 }} className="absolute inset-0 h-full w-full object-cover object-center" />
        </AnimatePresence>
      </div>
      <div className="absolute inset-0 bg-navy/55" />
      <div className="relative z-10 mx-auto w-full min-w-0 max-w-4xl overflow-hidden rounded-2xl border border-white/20 bg-navy/70 px-4 py-8 text-center shadow-2xl backdrop-blur-md sm:px-10 sm:py-11 lg:px-16 lg:py-12">
        <p className="mb-4 font-heading text-xs font-bold uppercase tracking-[0.2em] text-white">Established 2018</p>
        <h1 className="mb-5 font-heading text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">Building Exceptional <span className="text-orange">Management Teams</span> For Global Markets</h1>
        <p className="mx-auto mb-8 max-w-2xl font-body text-base leading-relaxed text-white/85 sm:text-lg">Adequate Management Pvt. Ltd. provides world-class solutions for Payroll Management, Placement Services, Legal Compliances, and Contract Manpower for Blue & White Collar needs.</p>
        <div className="flex flex-col justify-center gap-3 sm:flex-row sm:gap-4">
          <Link to="/contact" className="inline-flex min-w-0 items-center justify-center rounded-xl bg-orange px-4 py-3.5 font-body text-sm font-bold text-white transition-colors hover:bg-white hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-navy sm:px-8 sm:text-base">Partner With AMPL</Link>
          <Link to="/services" className="inline-flex min-w-0 items-center justify-center rounded-xl border border-white/30 bg-white/10 px-4 py-3.5 font-body text-sm font-bold text-white transition-colors hover:bg-white hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-navy sm:px-8 sm:text-base">Explore Services</Link>
        </div>
      </div>
      <button type="button" onClick={() => showSlide(currentIndex - 1)} aria-label="Previous slide" className="absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-navy/60 text-white backdrop-blur transition hover:bg-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:left-6 lg:opacity-0 lg:group-hover:opacity-100 lg:group-focus-within:opacity-100"><ChevronLeft aria-hidden="true" /></button>
      <button type="button" onClick={() => showSlide(currentIndex + 1)} aria-label="Next slide" className="absolute right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-navy/60 text-white backdrop-blur transition hover:bg-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:right-6 lg:opacity-0 lg:group-hover:opacity-100 lg:group-focus-within:opacity-100"><ChevronRight aria-hidden="true" /></button>
      <div className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 gap-2" role="group" aria-label="Choose slide">
        {HERO_IMAGES.map((_, index) => <button key={index} type="button" onClick={() => showSlide(index)} aria-label={`Show slide ${index + 1}`} aria-current={currentIndex === index ? 'true' : undefined} className={`h-2.5 rounded-full border border-white transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-offset-2 focus-visible:ring-offset-navy ${currentIndex === index ? 'w-8 bg-orange' : 'w-2.5 bg-white/60 hover:bg-white'}`} />)}
      </div>
    </section>
  );
}

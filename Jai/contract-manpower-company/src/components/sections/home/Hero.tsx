import { useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion';
import { heroImages } from '../../../data/heroImages';
import Button from '../../ui/Button';

export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const ROTATION_INTERVAL = 5500; // 5.5 seconds per slide

  // Screen size detection for focal points
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Cinematic Image Rotation Timer
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % heroImages.length);
    }, ROTATION_INTERVAL);
    return () => clearInterval(timer);
  }, []);

  // Preload Next Image
  useEffect(() => {
    const nextIndex = (currentIndex + 1) % heroImages.length;
    const img = new Image();
    img.src = heroImages[nextIndex].src;
  }, [currentIndex]);

  // Desktop Mouse Parallax Effect (subtle depth)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { damping: 40, stiffness: 60 };
  const smx = useSpring(mouseX, springConfig);
  const smy = useSpring(mouseY, springConfig);

  const parallaxX = useTransform(smx, [-0.5, 0.5], [-6, 6]);
  const parallaxY = useTransform(smy, [-0.5, 0.5], [-6, 6]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (window.innerWidth < 1024) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  return (
    <section 
      onMouseMove={handleMouseMove}
      className="relative w-full min-h-[calc(100svh-68px)] lg:min-h-[calc(100svh-84px)] flex flex-col bg-[#1A1412] overflow-hidden"
    >
      {/* LAYER 1: CINEMATIC BACKGROUND IMAGE SYSTEM */}
      <motion.div 
        style={{ x: parallaxX, y: parallaxY }} 
        className="absolute inset-[-20px] z-0 pointer-events-none"
      >
        <AnimatePresence>
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <motion.img
              src={heroImages[currentIndex].src}
              initial={{ 
                scale: heroImages[currentIndex].motion.scale[0], 
                x: heroImages[currentIndex].motion.x[0], 
                y: heroImages[currentIndex].motion.y[0] 
              }}
              animate={{ 
                scale: heroImages[currentIndex].motion.scale[1], 
                x: heroImages[currentIndex].motion.x[1], 
                y: heroImages[currentIndex].motion.y[1] 
              }}
              transition={{ duration: 7, ease: "linear" }}
              style={{ objectPosition: isMobile ? heroImages[currentIndex].mobilePosition : heroImages[currentIndex].desktopPosition }}
              className={`w-full h-full object-cover ${heroImages[currentIndex].origin}`}
              alt={heroImages[currentIndex].alt}
            />
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* LAYER 2: DYNAMIC READABILITY OVERLAY */}
      {/* Darker left, lighter right, ensuring perfect contrast while preserving the photo */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#110D0B]/85 via-[#1A1412]/50 to-transparent z-10 pointer-events-none"></div>
      <div className="absolute inset-0 bg-primary/10 mix-blend-overlay z-10 pointer-events-none"></div>

      {/* LAYER 3: HERO CONTENT (SAFE AREA) */}
      <div className="relative z-20 flex-1 flex flex-col justify-center px-4 sm:px-8 lg:px-12 max-w-[1440px] mx-auto w-full pt-[8vh] pb-32 sm:pb-36">
        <div className="max-w-[620px] w-full flex flex-col items-start text-left">
          
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="flex items-center gap-3 mb-4 sm:mb-6"
          >
            <span className="w-6 h-[2px] bg-accent"></span>
            <span className="text-accent font-bold tracking-widest uppercase text-[11px] sm:text-[13px]">
              Contract Manpower & Workforce Solutions
            </span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-[clamp(34px,5vw,68px)] leading-[1.05] font-extrabold text-white mb-6 lg:mb-7 tracking-tight"
          >
            Reliable Workforce.<br />
            Stronger Operations.
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-base sm:text-lg text-white/85 mb-8 lg:mb-10 max-w-[540px] leading-relaxed"
          >
            Jay Mata Di Corporate helps factories, manufacturing units, warehouses and growing businesses build dependable teams through flexible contract manpower and workforce solutions.
          </motion.p>
          
          {/* CTA CONTAINER - STRICTLY CONTROLLED FLEX LAYOUT */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full max-w-[320px] sm:max-w-none"
          >
            <Button 
              to="/request-manpower" 
              variant="primary" 
              className="h-[52px] sm:h-[56px] px-6 sm:px-8 text-[14px] sm:text-[15px] font-bold shadow-xl hover:shadow-2xl w-full sm:w-auto text-center justify-center transform transition-transform hover:-translate-y-[2px] whitespace-nowrap"
            >
              REQUEST MANPOWER
            </Button>
            <Button 
              to="/services" 
              variant="outline" 
              className="h-[52px] sm:h-[56px] px-6 sm:px-8 text-[14px] sm:text-[15px] font-bold border-white/30 text-white hover:bg-white/10 transition-all w-full sm:w-auto text-center justify-center transform hover:-translate-y-[2px] whitespace-nowrap backdrop-blur-sm"
            >
              EXPLORE SERVICES
            </Button>
          </motion.div>
        </div>
      </div>

      {/* LAYER 4: BOTTOM SAFE AREA (CONTROLS & INDICATORS) */}
      <div className="absolute bottom-0 left-0 right-0 z-30 px-4 sm:px-8 lg:px-12 max-w-[1440px] mx-auto w-full h-24 sm:h-32 flex items-center justify-between pb-4 sm:pb-8">
        
        {/* Left: Brand Micro-Label (Hidden on mobile to keep clean) */}
        <div className="hidden lg:block">
          <span className="text-[10px] tracking-[0.2em] uppercase font-bold text-white/50">
            SKILLED • SEMI-SKILLED • GENERAL WORKFORCE
          </span>
        </div>

        {/* Center: Scroll Prompt (Desktop only) */}
        <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 bottom-8 flex-col items-center opacity-50">
          <span className="text-[9px] uppercase tracking-widest text-white mb-2">Explore</span>
          <motion.div 
            animate={{ y: [0, 6, 0] }} 
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }} 
            className="w-[1px] h-6 bg-gradient-to-b from-white to-transparent" 
          />
        </div>

        {/* Right / Mobile Center: Slide Indicator */}
        <div className="flex items-center gap-4 w-full lg:w-auto justify-center lg:justify-end mt-auto lg:mt-0 pb-4 lg:pb-0">
          <div className="text-white font-mono text-xs sm:text-sm tracking-widest font-semibold flex items-center w-[60px] justify-between">
            <AnimatePresence mode="wait">
              <motion.span 
                key={currentIndex}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.3 }}
              >
                0{currentIndex + 1}
              </motion.span>
            </AnimatePresence>
            <span className="text-white/40">/</span>
            <span className="text-white/40">0{heroImages.length}</span>
          </div>
          
          {/* Animated Progress Bar */}
          <div className="w-24 sm:w-32 h-[3px] bg-white/20 rounded-full overflow-hidden relative">
            <motion.div 
              key={currentIndex}
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: ROTATION_INTERVAL / 1000, ease: "linear" }}
              className="absolute left-0 top-0 bottom-0 bg-accent rounded-full"
            />
          </div>
        </div>

      </div>
    </section>
  );
}

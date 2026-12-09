import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';
export function LoadingScreen() {
  const [show, setShow] = useState(() => !sessionStorage.getItem('yps-loaded'));
  const reduce = useReducedMotion();
  useEffect(() => {
    if (!show) return;
    sessionStorage.setItem('yps-loaded', 'true');
    const timer = setTimeout(() => setShow(false), reduce ? 80 : 1750);
    return () => clearTimeout(timer);
  }, [show, reduce]);
  return (
    <AnimatePresence>
      {show && (
        <motion.div className="loader" exit={{ opacity: 0 }} transition={{ duration: 0.42 }}>
          <motion.div
            className="loader-door loader-door-left"
            animate={reduce ? {} : { x: '-101%' }}
            transition={{ delay: 1.28, duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
          />
          <motion.div
            className="loader-door loader-door-right"
            animate={reduce ? {} : { x: '101%' }}
            transition={{ delay: 1.28, duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
          />
          <motion.div
            className="loader-mark"
            aria-label="Loading YPS portfolio"
            initial={reduce ? false : { clipPath: 'inset(100% 0 0 0)' }}
            animate={{ clipPath: 'inset(0% 0 0 0)' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <span>Y</span>
            <span>P</span>
            <span>S</span>
          </motion.div>
          <motion.div
            className="loader-rule"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.32, duration: 0.72, ease: [0.65, 0, 0.35, 1] }}
          />
          <div className="loader-grid" />
          <small>DIGITAL CRAFT / INITIALIZING</small>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

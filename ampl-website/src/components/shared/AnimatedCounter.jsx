import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export default function AnimatedCounter({ value, label }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const [count, setCount] = useState(0);
  
  // Parse value to separate numeric part and suffix
  const match = String(value).match(/^(\d+)(.*)$/);
  const isNumeric = match !== null;
  const target = isNumeric ? parseInt(match[1], 10) : 0;
  const suffix = isNumeric ? match[2] : '';

  useEffect(() => {
    if (isInView && isNumeric) {
      let startTime;
      const duration = 2000; // 2 seconds

      const animate = (time) => {
        if (!startTime) startTime = time;
        const progress = Math.min((time - startTime) / duration, 1);
        
        // easeOutExpo for smooth deceleration
        const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        
        setCount(Math.floor(easeProgress * target));
        
        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          setCount(target);
        }
      };
      
      requestAnimationFrame(animate);
    }
  }, [isInView, isNumeric, target]);

  return (
    <div ref={ref} className="flex flex-col items-center sm:items-start">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="font-heading text-3xl sm:text-4xl font-bold text-navy"
      >
        {isNumeric ? `${count}${suffix}` : value}
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="font-body text-sm font-medium text-gray-500 uppercase tracking-wider mt-1 text-center sm:text-left"
      >
        {label}
      </motion.div>
    </div>
  );
}

import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Star, ShieldCheck, Clock, Building2 } from 'lucide-react';

// TODO: update stats numbers when milestones change
const statsData = [
  {
    id: 1,
    value: 951,
    suffix: '+',
    label: 'Google Reviews',
    description: 'Flawless 5.0 Star Verified Rating',
    icon: Star
  },
  {
    id: 2,
    value: 900,
    suffix: '+',
    label: 'VIP & Corporate Clients',
    description: 'HNIs, Executives & Event Hosts',
    icon: Building2
  },
  {
    id: 3,
    value: 2,
    suffix: ' Hrs',
    label: 'Rapid Deployment',
    description: 'Fastest arrival across Delhi NCR',
    icon: Clock
  },
  {
    id: 4,
    value: 24,
    suffix: '/7',
    label: 'Round-The-Clock Service',
    description: 'Always on call with zero downtime',
    icon: ShieldCheck
  }
];

function SingleCounter({ target, suffix, inView }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1600; // ms
    const stepTime = 25;
    const steps = duration / stepTime;
    const increment = target / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

export default function StatsCounter() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <section ref={ref} className="bg-[#0E1626] text-white py-16 sm:py-20 relative overflow-hidden border-y border-[#B8893A]/30">
      <div className="absolute inset-0 bg-shield-dark-pattern opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
          {statsData.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: idx * 0.12 }}
                className="text-center flex flex-col items-center"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#B8893A]/15 border border-[#B8893A]/40 flex items-center justify-center text-[#D9B96A] mb-4">
                  <Icon className="w-6 h-6" />
                </div>

                <div className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-serif gold-gradient-text tracking-tight mb-2">
                  <SingleCounter target={item.value} suffix={item.suffix} inView={isInView} />
                </div>

                <h4 className="text-base sm:text-lg font-bold text-white mb-1">
                  {item.label}
                </h4>

                <p className="text-xs sm:text-sm text-slate-400">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

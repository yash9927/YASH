import { useState } from 'react';
import { Plus } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { portfolio } from '../../data/portfolio';
import { SectionHeading } from '../ui/Reveal';
export function Services() {
  const [open, setOpen] = useState(0);
  const reduceMotion = useReducedMotion();
  return (
    <section
      id="capabilities"
      className="section services-section section-light"
      data-theme="light"
    >
      <div className="section-shell">
        <SectionHeading
          eyebrow="05 / DEVELOPMENT CAPABILITIES"
          title="Frontend capabilities for maintainable applications."
        />
        <div className="service-list">
          {portfolio.services.map((s, i) => (
            <div
              className={`service-row service-panel service-panel-${i} ${open === i ? 'open' : ''}`}
              key={s.title}
            >
              <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
                <span className="mono">0{i + 1}</span>
                <strong>{s.title}</strong>
                <Plus />
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    className="service-reveal"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: reduceMotion ? 0 : undefined }}
                  >
                    <p>{s.text}</p>
                    <div className={`mini-interface mini-interface-${i}`}>
                      <i />
                      <i />
                      <i />
                      <span />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

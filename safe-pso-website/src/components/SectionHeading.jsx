import React from 'react';
import { motion } from 'framer-motion';

export default function SectionHeading({
  badge,
  title,
  subtitle,
  align = 'center',
  dark = false,
  className = ''
}) {
  const isCenter = align === 'center';

  return (
    <div className={`mb-12 md:mb-16 ${isCenter ? 'text-center mx-auto max-w-3xl' : 'max-w-2xl'} ${className}`}>
      {badge && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest mb-3.5 ${
            dark
              ? 'bg-[#B8893A]/20 text-[#D9B96A] border border-[#B8893A]/30'
              : 'bg-[#FBF6EA] text-[#9C7229] border border-[#B8893A]/30'
          }`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#B8893A]"></span>
          {badge}
        </motion.div>
      )}

      {title && (
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className={`text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight font-serif ${
            dark ? 'text-white' : 'text-[#0E1626]'
          }`}
        >
          {title}
        </motion.h2>
      )}

      {/* Decorative gold underline bar */}
      <motion.div
        initial={{ opacity: 0, width: 0 }}
        whileInView={{ opacity: 1, width: isCenter ? '70px' : '60px' }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className={`h-1 rounded-full gold-gradient-bg mt-3 mb-4 ${isCenter ? 'mx-auto' : ''}`}
      />

      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className={`text-base sm:text-lg leading-relaxed ${
            dark ? 'text-slate-300' : 'text-[#4B5563]'
          }`}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}

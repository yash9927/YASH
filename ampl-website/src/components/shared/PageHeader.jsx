import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function PageHeader({ title, subtitle }) {
  return (
    <section className="bg-gradient-to-r from-navy to-cobalt py-24 flex flex-col items-center justify-center text-center">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="font-body text-sm font-medium text-sky mb-4 uppercase tracking-wider">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <span className="mx-2 text-gray-400">/</span>
            <span className="text-white">{title}</span>
          </div>
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6 drop-shadow-md">
            {title}
          </h1>
          {subtitle && (
            <p className="font-body text-lg text-blue-100 max-w-2xl mx-auto drop-shadow-sm">
              {subtitle}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}

import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquare } from 'lucide-react';

export default function WhatsAppButton() {
  const phoneNumber = '919990266712';
  const prefilledMessage = encodeURIComponent('Hi, I need security services');
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${prefilledMessage}`;

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Safe PSO Security on WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      className="fixed bottom-20 md:bottom-6 right-5 z-40 bg-[#25D366] hover:bg-[#20ba59] text-white p-3.5 sm:p-4 rounded-full shadow-2xl flex items-center justify-center group focus:outline-none focus:ring-4 focus:ring-[#25D366]/40"
    >
      <div className="relative">
        {/* Animated pulse ring */}
        <span className="absolute -inset-1 rounded-full bg-[#25D366] opacity-60 animate-ping pointer-events-none" />
        
        {/* WhatsApp Icon */}
        <svg
          className="w-7 h-7 fill-current relative z-10"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M17.472 14.382c-.301-.15-1.782-.879-2.058-.98-.276-.1-.476-.15-.676.15-.2.301-.776.98-.952 1.18-.175.201-.35.226-.651.076-.3-.15-1.268-.468-2.416-1.492-.894-.798-1.497-1.784-1.673-2.085-.175-.301-.019-.464.132-.614.135-.135.301-.35.451-.526.15-.175.2-.301.301-.501.1-.201.05-.376-.025-.526-.075-.15-.676-1.63-.927-2.233-.244-.588-.493-.508-.676-.517l-.577-.01c-.2 0-.526.075-.802.376-.276.3-1.052 1.028-1.052 2.506 0 1.478 1.077 2.906 1.228 3.107.15.2 2.119 3.235 5.133 4.538.717.31 1.277.495 1.713.633.72.228 1.375.196 1.894.118.578-.087 1.782-.727 2.033-1.429.251-.702.251-1.303.175-1.429-.075-.125-.276-.201-.577-.351z" />
          <path d="M12.004 0C5.385 0 .02 5.365.02 11.984c0 2.109.55 4.168 1.594 5.981L0 24l6.195-1.587a11.94 11.94 0 0 0 5.809 1.57h.005c6.618 0 11.98-5.365 11.98-11.984.001-3.203-1.244-6.213-3.51-8.479A11.905 11.905 0 0 0 12.004 0zm0 21.97h-.004a9.92 9.92 0 0 1-5.06-1.385l-.363-.215-3.76.963.999-3.666-.237-.378a9.927 9.927 0 0 1-1.523-5.305c0-5.485 4.464-9.95 9.952-9.95 2.657 0 5.156 1.034 7.034 2.913a9.89 9.89 0 0 1 2.912 7.033c0 5.487-4.464 9.954-9.948 9.954z" />
        </svg>

        {/* Hover Tooltip on desktop */}
        <span className="hidden md:block absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-[#0E1626] text-white text-xs font-semibold px-3 py-1.5 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-xl border border-white/10">
          WhatsApp Us: Hi, I need security services
        </span>
      </div>
    </motion.a>
  );
}

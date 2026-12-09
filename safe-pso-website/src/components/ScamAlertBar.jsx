import React, { useState } from 'react';
import { ShieldAlert, X, PhoneCall } from 'lucide-react';

export default function ScamAlertBar() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="bg-[#0E1626] text-[#FBF6EA] border-b border-[#B8893A]/30 text-xs sm:text-sm py-2 px-3 sm:px-6 relative z-50 transition-all">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-4">
        <div className="flex items-center gap-2 flex-1 justify-center sm:justify-start">
          <span className="inline-flex items-center justify-center p-1 rounded-full bg-[#B8893A]/20 text-[#D9B96A] shrink-0">
            <ShieldAlert className="w-3.5 h-3.5" />
          </span>
          <p className="font-medium text-center sm:text-left text-[11px] sm:text-xs md:text-sm leading-tight text-white/90">
            <span className="text-[#D9B96A] font-semibold">Security Alert:</span>{' '}
            100% Verified Ex-Servicemen PSOs & Licensed Armed Gunmen | Strict No-Advance Scam Policy
          </p>
        </div>

        <div className="hidden lg:flex items-center gap-4 shrink-0 text-xs font-medium">
          <a
            href="tel:+918178655049"
            className="text-white/80 hover:text-[#D9B96A] flex items-center gap-1 transition-colors"
          >
            <PhoneCall className="w-3 h-3 text-[#B8893A]" />
            Helpline: +91 81786 55049
          </a>
          <span className="text-white/30">|</span>
          <span className="text-emerald-400 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            2-Hour Rapid Deployment
          </span>
        </div>

        <button
          onClick={() => setDismissed(true)}
          className="text-white/60 hover:text-white p-1 rounded-full hover:bg-white/10 transition-colors ml-1 shrink-0"
          aria-label="Dismiss alert bar"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}

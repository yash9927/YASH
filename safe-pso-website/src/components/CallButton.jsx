import React from 'react';
import { Phone, MessageSquare } from 'lucide-react';

export default function CallButton() {
  const phone = '+919990266712';
  const whatsappUrl = 'https://wa.me/919990266712?text=Hi%2C%20I%20need%20security%20services';

  return (
    <>
      {/* Sticky Bottom Bar on Mobile Devices */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-[#0E1626]/95 backdrop-blur-md border-t border-[#B8893A]/40 p-2.5 flex items-center gap-2.5 md:hidden shadow-2xl">
        <a
          href={`tel:${phone}`}
          className="flex-1 bg-white hover:bg-slate-100 text-[#0E1626] font-bold text-xs py-3 px-3 rounded-xl flex items-center justify-center gap-2 shadow-sm transition-transform active:scale-95"
        >
          <Phone className="w-4 h-4 text-[#B8893A]" />
          <span>Call 099902 66712</span>
        </a>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-xs py-3 px-3 rounded-xl flex items-center justify-center gap-2 shadow-sm transition-transform active:scale-95"
        >
          <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
            <path d="M12.004 0C5.385 0 .02 5.365.02 11.984c0 2.109.55 4.168 1.594 5.981L0 24l6.195-1.587a11.94 11.94 0 0 0 5.809 1.57h.005c6.618 0 11.98-5.365 11.98-11.984.001-3.203-1.244-6.213-3.51-8.479A11.905 11.905 0 0 0 12.004 0z" />
          </svg>
          <span>WhatsApp Us</span>
        </a>
      </div>
    </>
  );
}

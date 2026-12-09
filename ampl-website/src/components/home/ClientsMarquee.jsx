import React from 'react';
import { motion } from 'framer-motion';

export default function ClientsMarquee() {
  // Authentic client data strictly from AMPL Company Profile
  const authenticClients = [
    { name: 'Motherson Sumi Systems Ltd.', location: 'Sanand / Pithampur' },
    { name: 'Yazaki India Pvt. Ltd.', location: 'Bangalore / Bhiwadi' },
    { name: 'Oswal Die Casting Pvt. Ltd.', location: 'Faridabad' },
    { name: 'Elin Electronics India Ltd.', location: 'Ghaziabad' },
    { name: 'Big Basket', location: 'Noida' },
    { name: 'Sheela Foam', location: 'Kala Amb, Himachal' },
    { name: 'Sriram Piston India Pvt. Ltd.', location: 'Bhiwadi' },
    { name: 'Paramount Group', location: 'Haridwar' },
  ];

  // Quadruple the array for a perfectly seamless infinite scroll loop
  const marqueeClients = [...authenticClients, ...authenticClients, ...authenticClients, ...authenticClients];

  return (
    <section className="py-24 bg-white overflow-hidden border-y border-gray-100">
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 rounded-full border border-gray-100 bg-lightgray px-4 py-1.5 mb-6">
          <span className="font-heading text-xs font-bold uppercase tracking-widest text-navy">
            Our Elite Network
          </span>
        </div>
        <h2 className="font-heading text-3xl sm:text-4xl font-bold text-navy">
          Trusted By Industry Leaders
        </h2>
      </div>

      {/* Marquee Container with edge fade masks */}
      <div
        className="relative flex overflow-x-hidden group"
        style={{ maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)' }}
      >
        <div className="flex gap-6 px-3 animate-marquee group-hover:[animation-play-state:paused]">
          {marqueeClients.map((client, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -5, borderColor: '#0B4D9C' }}
              className="flex-shrink-0 w-72 bg-lightgray/50 border border-transparent rounded-2xl p-6 shadow-sm hover:shadow-lg hover:shadow-navy/5 transition-all duration-300 flex flex-col justify-center"
            >
              <h4 className="font-heading font-extrabold text-navy mb-2 truncate">
                {client.name}
              </h4>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-orange" />
                <p className="font-body text-xs font-semibold text-navy/60 truncate">
                  {client.location}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
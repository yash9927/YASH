import React from 'react';
import ContactForm from '../components/sections/ContactForm';
import banner1 from '../assets/banner-1.png';
import banner2 from '../assets/banner-2.png';
import banner3 from '../assets/banner-3.png';
import logo from '../assets/logo.png';

const Gallery = () => {
  // Using the downloaded assets directly
  const images = [
    banner1,
    banner2,
    banner3,
    logo,
    banner1,
    banner2
  ];

  return (
    <>
      <div className="bg-brand-navy py-16 md:py-24 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Our Gallery</h1>
        <p className="text-white/80 max-w-2xl mx-auto px-6 text-lg">A glimpse into our professional team and daily operations.</p>
      </div>

      <section className="bg-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {images.map((src, idx) => (
              <div key={idx} className="aspect-[4/3] rounded-md overflow-hidden border border-gray-200">
                <img 
                  src={src} 
                  alt={`Gallery image ${idx + 1}`} 
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactForm />
    </>
  );
};

export default Gallery;
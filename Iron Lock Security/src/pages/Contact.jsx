import React from 'react';
import ContactForm from '../components/sections/ContactForm';

const Contact = () => {
  return (
    <>
      <div className="bg-brand-navy py-16 md:py-24 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Contact Us</h1>
        <p className="text-white/80 max-w-2xl mx-auto px-6 text-lg">We are here to answer your questions and provide the right solutions for you.</p>
      </div>
      <ContactForm />
    </>
  );
};

export default Contact;
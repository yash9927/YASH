import React from 'react';
import AboutUs from '../components/sections/AboutUs';
import StatsBar from '../components/sections/StatsBar';
import { ShieldCheck, Target, Award } from 'lucide-react';

const About = () => {
  return (
    <>
      <div className="bg-brand-navy py-16 md:py-24 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">About Iron Lock Security</h1>
        <p className="text-white/80 max-w-2xl mx-auto px-6 text-lg">Your trusted partner in comprehensive security and manpower solutions.</p>
      </div>
      
      <AboutUs />
      
      <section className="bg-brand-light py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 border border-gray-200 rounded-md text-center">
              <div className="w-16 h-16 bg-brand-light text-brand-cyan rounded-md flex items-center justify-center mx-auto mb-6">
                <Target size={32} />
              </div>
              <h3 className="text-xl font-bold text-brand-charcoal mb-4">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">To provide unmatched security and manpower solutions with unwavering integrity and dedication to client safety.</p>
            </div>
            <div className="bg-white p-8 border border-gray-200 rounded-md text-center">
              <div className="w-16 h-16 bg-brand-light text-brand-cyan rounded-md flex items-center justify-center mx-auto mb-6">
                <ShieldCheck size={32} />
              </div>
              <h3 className="text-xl font-bold text-brand-charcoal mb-4">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">To be the most reliable and trusted security and facilities management partner across the nation.</p>
            </div>
            <div className="bg-white p-8 border border-gray-200 rounded-md text-center">
              <div className="w-16 h-16 bg-brand-light text-brand-cyan rounded-md flex items-center justify-center mx-auto mb-6">
                <Award size={32} />
              </div>
              <h3 className="text-xl font-bold text-brand-charcoal mb-4">Core Values</h3>
              <p className="text-gray-600 leading-relaxed">Discipline, excellence, integrity, and a relentless commitment to the safety and success of our clients.</p>
            </div>
          </div>
        </div>
      </section>

      <StatsBar />
    </>
  );
};

export default About;
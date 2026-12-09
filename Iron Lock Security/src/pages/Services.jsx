import React from 'react';
import ServicesGrid from '../components/sections/ServicesGrid';
import ContactForm from '../components/sections/ContactForm';
import { 
  securityServices, 
  manpowerServices, 
  commercialSecuritySubItems, 
  industrialManpowerSubItems,
  commercialManpowerSubItems
} from '../data/siteData';
import { Shield, Users, Building, Factory, Briefcase } from 'lucide-react';

const Services = () => {
  return (
    <>
      <div className="bg-brand-navy py-16 md:py-24 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Our Services</h1>
        <p className="text-white/80 max-w-2xl mx-auto px-6 text-lg">Comprehensive solutions designed to secure your assets and streamline your operations.</p>
      </div>

      <ServicesGrid 
        tag="Security Solutions" 
        title="Core Security Services" 
        services={securityServices} 
        icon={Shield} 
        bgClass="bg-white" 
      />

      <ServicesGrid 
        tag="Commercial Security" 
        title="Corporate & Commercial Protection" 
        services={commercialSecuritySubItems} 
        icon={Building} 
        bgClass="bg-brand-light" 
      />

      <ServicesGrid 
        tag="Manpower Supply" 
        title="Core Manpower Services" 
        services={manpowerServices} 
        icon={Users} 
        bgClass="bg-white" 
      />

      <ServicesGrid 
        tag="Industrial Manpower" 
        title="Industrial Staffing Solutions" 
        services={industrialManpowerSubItems} 
        icon={Factory} 
        bgClass="bg-brand-light" 
      />

      <ServicesGrid 
        tag="Commercial Manpower" 
        title="Commercial Staffing Solutions" 
        services={commercialManpowerSubItems} 
        icon={Briefcase} 
        bgClass="bg-white" 
      />

      <ContactForm />
    </>
  );
};

export default Services;
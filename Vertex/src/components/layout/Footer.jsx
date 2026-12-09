import { Link } from 'react-router-dom';
import { ExternalLink, Building2, MapPin, ArrowUp, ChevronRight } from 'lucide-react';
import { navigationLinks, services, contactInfo } from '../../data/siteData';
import BrandLogo from '../ui/BrandLogo';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-vertex-charcoal text-vertex-light-gray pt-16 pb-8 border-t-[6px] border-vertex-primary">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Col */}
          <div className="flex flex-col gap-6">
            <div className="bg-white p-3 inline-block rounded-lg self-start">
              <BrandLogo />
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Paper mill manufacturer and supplier based in Faridabad, Haryana. Connect with Vertex Workforce Solutions for product and purchase enquiries.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-heading font-semibold text-lg mb-6 flex items-center gap-2">
              <span className="w-8 h-[2px] bg-vertex-primary inline-block"></span>
              Quick Links
            </h3>
            <ul className="flex flex-col gap-3">
              {navigationLinks.map(link => (
                <li key={link.path}>
                  <Link 
                    to={link.path} 
                    className="text-gray-400 hover:text-white transition-colors flex items-center gap-1 group"
                  >
                    <ChevronRight size={14} className="text-vertex-primary opacity-0 group-hover:opacity-100 transition-opacity -ml-2" />
                    <span className="group-hover:translate-x-1 transition-transform">{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-heading font-semibold text-lg mb-6 flex items-center gap-2">
              <span className="w-8 h-[2px] bg-vertex-primary inline-block"></span>
              Products & Enquiries
            </h3>
            <ul className="flex flex-col gap-3">
              {services.slice(0, 5).map(service => (
                <li key={service.id}>
                  <Link 
                    to="/products" 
                    className="text-gray-400 hover:text-white transition-colors flex items-center gap-1 group text-sm"
                  >
                    <ChevronRight size={14} className="text-vertex-primary opacity-0 group-hover:opacity-100 transition-opacity -ml-2" />
                    <span className="group-hover:translate-x-1 transition-transform">{service.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-heading font-semibold text-lg mb-6 flex items-center gap-2">
              <span className="w-8 h-[2px] bg-vertex-primary inline-block"></span>
              Contact Us
            </h3>
            <ul className="flex flex-col gap-4 text-sm">
              <li className="flex items-start gap-3 text-gray-400"><Building2 size={20} className="shrink-0" /><span>Proprietor<br />{contactInfo.proprietor}</span></li>
              <li><a href={contactInfo.profileUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-gray-400 hover:text-white"><ExternalLink size={20} />Enquire on TradeIndia</a></li>
              <li className="flex items-start gap-3 text-gray-400">
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center shrink-0">
                  <MapPin size={16} />
                </div>
                <span className="mt-1 leading-relaxed">{contactInfo.address}</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row items-center justify-between gap-4 relative">
          <p className="text-gray-500 text-sm">
            &copy; {currentYear} Vertex Workforce Solutions. All rights reserved.
          </p>
          <button 
            onClick={scrollToTop}
            className="md:absolute right-0 -top-4 w-10 h-10 bg-vertex-primary text-white flex items-center justify-center rounded hover:bg-vertex-dark transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-vertex-charcoal focus-visible:ring-vertex-primary outline-none"
            aria-label="Scroll to top"
          >
            <ArrowUp size={20} />
          </button>
        </div>
      </div>
    </footer>
  );
}

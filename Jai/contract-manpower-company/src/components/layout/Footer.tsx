import { Link } from 'react-router-dom';
import { companyConfig } from '../../data/config';
import Button from '../ui/Button';
import JMCLogo from '../../assets/JMC.png';

export default function Footer() {
  return (
    <footer className="bg-soft border-t border-border pt-16 pb-8">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 mb-12">
          
          <div className="lg:col-span-2">
            <Link to="/" className="inline-block mb-6">
              <img src={JMCLogo} alt="Jay Mata Di Corporate" className="h-14 w-auto object-contain" />
            </Link>
            <p className="text-muted mb-8 max-w-sm">
              Reliable workforce solutions for businesses that depend on people.
            </p>
            <Button to="/request-manpower" variant="primary" className="text-sm px-6 py-3">
              REQUEST MANPOWER
            </Button>
          </div>
          
          <div>
            <h4 className="font-bold text-primary mb-6">Services</h4>
            <ul className="space-y-4 text-sm text-muted">
              <li><Link to="/services" className="hover:text-accent transition-colors">Contract Manpower</Link></li>
              <li><Link to="/services" className="hover:text-accent transition-colors">Industrial Manpower</Link></li>
              <li><Link to="/services" className="hover:text-accent transition-colors">Warehouse Manpower</Link></li>
              <li><Link to="/services" className="hover:text-accent transition-colors">Skilled Workforce</Link></li>
              <li><Link to="/services" className="hover:text-accent transition-colors">Workforce Outsourcing</Link></li>
              <li><Link to="/services" className="hover:text-accent transition-colors">Payroll Support</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-primary mb-6">Industries</h4>
            <ul className="space-y-4 text-sm text-muted">
              <li><Link to="/industries" className="hover:text-accent transition-colors">Manufacturing</Link></li>
              <li><Link to="/industries" className="hover:text-accent transition-colors">Logistics</Link></li>
              <li><Link to="/industries" className="hover:text-accent transition-colors">Warehousing</Link></li>
              <li><Link to="/industries" className="hover:text-accent transition-colors">Construction</Link></li>
              <li><Link to="/industries" className="hover:text-accent transition-colors">FMCG</Link></li>
              <li><Link to="/industries" className="hover:text-accent transition-colors">Hospitality</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-primary mb-6">Company</h4>
            <ul className="space-y-4 text-sm text-muted">
              <li><Link to="/about" className="hover:text-accent transition-colors">About Us</Link></li>
              <li><Link to="/compliance" className="hover:text-accent transition-colors">Our Process</Link></li>
              <li><Link to="/compliance" className="hover:text-accent transition-colors">Compliance</Link></li>
              <li><Link to="/resources" className="hover:text-accent transition-colors">Resources</Link></li>
              <li><Link to="/contact" className="hover:text-accent transition-colors">Contact</Link></li>
            </ul>
          </div>
          
        </div>
        
        <div className="pt-8 border-t border-border/60">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-muted">
            <div className="mb-4 md:mb-0">
              <span className="font-semibold text-primary mr-2">Contact:</span>
              <a href={`tel:${companyConfig.contact.phone.replace(/\\s+/g, '')}`} className="hover:text-accent transition-colors mr-4">{companyConfig.contact.phone}</a>
              <span className="hidden sm:inline text-border mr-4">|</span>
              <a href={`mailto:${companyConfig.contact.email}`} className="hover:text-accent transition-colors block sm:inline mt-2 sm:mt-0">{companyConfig.contact.email}</a>
            </div>
            <div>
              <p>{companyConfig.contact.address}</p>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-border/60 flex flex-col md:flex-row justify-between items-center text-xs text-muted/70">
          <p>© 2026 Jay Mata Di Corporate. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="/privacy-policy" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-primary transition-colors">Terms</Link>
          </div>
        </div>
        
      </div>
    </footer>
  );
}

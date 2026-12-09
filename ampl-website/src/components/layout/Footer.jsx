import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, ChevronRight } from 'lucide-react';

const LinkedinIcon = ({ size = 24 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>
);

const TwitterIcon = ({ size = 24 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" /></svg>
);

const FacebookIcon = ({ size = 24 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>
);

const companyLinks = ['Home', 'About', 'Services', 'Careers', 'Contact'];
const services = ['Payroll Management', 'Placement Services', 'Legal Compliance', 'Contract Manpower', 'NAPS & Apprenticeship'];

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const socialLinkClass = 'flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/75 transition-colors duration-200 hover:border-orange hover:bg-orange hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-offset-2 focus-visible:ring-offset-navy';
  const textLinkClass = 'transition-colors duration-200 hover:text-orange focus-visible:outline-none focus-visible:text-orange focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-offset-2 focus-visible:ring-offset-navy';

  return (
    <footer id="site-footer" className="relative overflow-hidden border-t-[3px] border-orange bg-navy pb-6 pt-14 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-y-0">
          <div className="min-w-0 lg:col-span-4 lg:pr-8">
            <Link to="/" aria-label="Adequate Management home" className="mb-5 inline-flex rounded-lg bg-white p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-offset-2 focus-visible:ring-offset-navy">
              <img src="/Logo1.png" alt="Adequate Management Pvt. Ltd." width="1254" height="1254" className="h-auto w-40 object-contain sm:w-44" />
            </Link>
            <p className="max-w-sm font-body text-sm leading-6 text-white/70">Adequate Management Pvt. Ltd. provides world-class PAN-India manpower, payroll, placement, and legal compliance services. Established in 2018.</p>
            <div className="mt-6 flex items-center gap-3">
              <a href="#" aria-label="LinkedIn" className={socialLinkClass}><LinkedinIcon size={17} /></a>
              <a href="#" aria-label="Twitter" className={socialLinkClass}><TwitterIcon size={17} /></a>
              <a href="#" aria-label="Facebook" className={socialLinkClass}><FacebookIcon size={17} /></a>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-2">
            <h2 className="mb-5 font-heading text-sm font-bold uppercase tracking-widest text-white">Company</h2>
            <ul className="space-y-3 font-body text-sm text-white/70">
              {companyLinks.map((item) => <li key={item}><Link to={item === 'Home' ? '/' : `/${item.toLowerCase()}`} className={`group inline-flex items-center ${textLinkClass}`}><ChevronRight size={14} className="mr-2 text-orange transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />{item}</Link></li>)}
            </ul>
          </div>

          <div className="min-w-0 lg:col-span-3">
            <h2 className="mb-5 font-heading text-sm font-bold uppercase tracking-widest text-white">Core Services</h2>
            <ul className="space-y-3 font-body text-sm text-white/70">
              {services.map((service) => <li key={service}><Link to="/services" className={`group inline-flex items-start ${textLinkClass}`}><span className="mr-3 mt-1.5 h-1.5 w-1.5 flex-none rounded-full bg-orange" aria-hidden="true" /><span>{service}</span></Link></li>)}
            </ul>
          </div>

          <div className="min-w-0 lg:col-span-3">
            <h2 className="mb-5 font-heading text-sm font-bold uppercase tracking-widest text-white">Headquarters</h2>
            <address className="not-italic">
              <ul className="space-y-4 font-body text-sm text-white/70">
                <li className="flex min-w-0 items-start"><MapPin size={18} className="mr-3 mt-0.5 flex-none text-orange" aria-hidden="true" /><span className="min-w-0 break-words leading-6">304, Satyam Ansal Building, R D C, Raj Nagar, Ghaziabad (UP)</span></li>
                <li className="flex min-w-0 items-start"><Phone size={18} className="mr-3 mt-0.5 flex-none text-orange" aria-hidden="true" /><a href="tel:+918266909220" className={`min-w-0 break-words leading-6 ${textLinkClass}`}>8266909220, 8006209220</a></li>
                <li className="flex min-w-0 items-start"><Mail size={18} className="mr-3 mt-0.5 flex-none text-orange" aria-hidden="true" /><a href="mailto:adeqmpl@gmail.com" className={`min-w-0 break-all leading-6 ${textLinkClass}`}>adeqmpl@gmail.com</a></li>
              </ul>
            </address>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-6 md:flex-row">
          <p className="text-center font-body text-xs text-white/60 md:text-left">&copy; {currentYear} Adequate Management Pvt. Ltd. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-body text-xs text-white/60">
            <Link to="/privacy-policy" className={textLinkClass}>Privacy Policy</Link>
            <Link to="/terms" className={textLinkClass}>Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

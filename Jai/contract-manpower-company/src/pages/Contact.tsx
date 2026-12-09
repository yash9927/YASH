import PageHero from '../components/layout/PageHero';
import SectionHeading from '../components/ui/SectionHeading';
import Button from '../components/ui/Button';
import { companyConfig } from '../data/config';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Contact() {
  return (
    <div className="bg-white min-h-screen pb-20">
      <PageHero 
        title="Let's Talk About Your Workforce Requirement" 
        description="Get in touch to discuss your workforce management and contract manpower needs."
      />
      
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 mt-20 grid grid-cols-1 lg:grid-cols-2 gap-16">
        
        <div>
          <SectionHeading alignment="left" title="Contact Us" className="mb-8" />
          
          <div className="space-y-8 mb-12">
            <div className="flex items-start">
              <div className="bg-soft p-3 rounded-full mr-4 text-primary">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-primary">Office Address</h4>
                <p className="text-muted mt-1">{companyConfig.name}<br/>{companyConfig.contact.address}</p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="bg-soft p-3 rounded-full mr-4 text-primary">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-primary">Phone</h4>
                <p className="text-muted mt-1">{companyConfig.contact.phone}</p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="bg-soft p-3 rounded-full mr-4 text-primary">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-primary">Email</h4>
                <p className="text-muted mt-1">{companyConfig.contact.email}</p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="bg-soft p-3 rounded-full mr-4 text-primary">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-primary">Working Hours</h4>
                <p className="text-muted mt-1">{companyConfig.contact.workingHours}</p>
              </div>
            </div>
          </div>

          <div className="bg-soft p-8 rounded-xl border border-border">
            <h3 className="font-bold text-xl text-primary mb-4">Looking for manpower?</h3>
            <p className="text-muted mb-6">Submit your detailed requirement through our workforce planning form.</p>
            <Button to="/request-manpower" variant="primary">
              REQUEST MANPOWER
            </Button>
          </div>
        </div>

        <div>
          <div className="bg-white p-8 rounded-xl shadow-lg border border-border">
            <h3 className="text-2xl font-bold text-primary mb-6">Send a Message</h3>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm font-semibold text-primary mb-2">Full Name</label>
                <input type="text" className="w-full px-4 py-3 border border-border rounded-md focus:ring-2 focus:ring-accent outline-none bg-soft" required />
              </div>
              <div>
                <label className="block text-sm font-semibold text-primary mb-2">Email Address</label>
                <input type="email" className="w-full px-4 py-3 border border-border rounded-md focus:ring-2 focus:ring-accent outline-none bg-soft" required />
              </div>
              <div>
                <label className="block text-sm font-semibold text-primary mb-2">Subject</label>
                <input type="text" className="w-full px-4 py-3 border border-border rounded-md focus:ring-2 focus:ring-accent outline-none bg-soft" required />
              </div>
              <div>
                <label className="block text-sm font-semibold text-primary mb-2">Message</label>
                <textarea rows={5} className="w-full px-4 py-3 border border-border rounded-md focus:ring-2 focus:ring-accent outline-none bg-soft" required></textarea>
              </div>
              <Button type="submit" variant="primary" className="w-full">
                SEND MESSAGE
              </Button>
            </form>
          </div>
        </div>

      </div>
    </div>
  );
}

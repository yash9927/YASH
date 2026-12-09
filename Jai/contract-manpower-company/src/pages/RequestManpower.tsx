import PageHero from '../components/layout/PageHero';
import SectionHeading from '../components/ui/SectionHeading';
import Button from '../components/ui/Button';
import { CheckCircle2 } from 'lucide-react';

export default function RequestManpower() {
  const reasons = [
    "Structured workforce planning",
    "Flexible manpower options",
    "Skilled and general workforce",
    "Deployment coordination",
    "Replacement support",
    "Ongoing workforce assistance"
  ];

  return (
    <div className="bg-soft min-h-screen pb-20">
      <PageHero 
        title="Tell Us Your Workforce Requirement" 
        description="Share a few details about your manpower requirement and the Jay Mata Di Corporate team will get back to you."
      />
      
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 mt-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
        
        <div className="lg:col-span-2 bg-white p-8 rounded-xl shadow-sm border border-border">
          <SectionHeading alignment="left" title="Request Form" className="mb-8" />
          
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-primary mb-2">Company Name *</label>
                <input type="text" className="w-full px-4 py-2 border border-border rounded-md focus:ring-2 focus:ring-accent outline-none" required />
              </div>
              <div>
                <label className="block text-sm font-semibold text-primary mb-2">Contact Person *</label>
                <input type="text" className="w-full px-4 py-2 border border-border rounded-md focus:ring-2 focus:ring-accent outline-none" required />
              </div>
              <div>
                <label className="block text-sm font-semibold text-primary mb-2">Designation</label>
                <input type="text" className="w-full px-4 py-2 border border-border rounded-md focus:ring-2 focus:ring-accent outline-none" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-primary mb-2">Phone Number *</label>
                <input type="tel" className="w-full px-4 py-2 border border-border rounded-md focus:ring-2 focus:ring-accent outline-none" required />
              </div>
              <div>
                <label className="block text-sm font-semibold text-primary mb-2">Email *</label>
                <input type="email" className="w-full px-4 py-2 border border-border rounded-md focus:ring-2 focus:ring-accent outline-none" required />
              </div>
              <div>
                <label className="block text-sm font-semibold text-primary mb-2">City *</label>
                <input type="text" className="w-full px-4 py-2 border border-border rounded-md focus:ring-2 focus:ring-accent outline-none" required />
              </div>
              <div>
                <label className="block text-sm font-semibold text-primary mb-2">Industry *</label>
                <select className="w-full px-4 py-2 border border-border rounded-md focus:ring-2 focus:ring-accent outline-none" required>
                  <option value="">Select Industry</option>
                  <option value="Manufacturing">Manufacturing</option>
                  <option value="Warehousing">Warehousing</option>
                  <option value="Logistics">Logistics</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-primary mb-2">Number of Workers Required *</label>
                <input type="number" className="w-full px-4 py-2 border border-border rounded-md focus:ring-2 focus:ring-accent outline-none" required />
              </div>
              <div>
                <label className="block text-sm font-semibold text-primary mb-2">Worker Category *</label>
                <select className="w-full px-4 py-2 border border-border rounded-md focus:ring-2 focus:ring-accent outline-none" required>
                  <option value="">Select Category</option>
                  <option value="Skilled">Skilled</option>
                  <option value="Semi-Skilled">Semi-Skilled</option>
                  <option value="General">General Workforce</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-primary mb-2">Required Roles</label>
                <input type="text" placeholder="e.g., Machine Operators, Loaders" className="w-full px-4 py-2 border border-border rounded-md focus:ring-2 focus:ring-accent outline-none" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-primary mb-2">Shift</label>
                <select className="w-full px-4 py-2 border border-border rounded-md focus:ring-2 focus:ring-accent outline-none">
                  <option value="Day">Day Shift</option>
                  <option value="Night">Night Shift</option>
                  <option value="Rotational">Rotational</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-primary mb-2">Expected Start Date</label>
                <input type="date" className="w-full px-4 py-2 border border-border rounded-md focus:ring-2 focus:ring-accent outline-none" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-primary mb-2">Accommodation Required?</label>
                <select className="w-full px-4 py-2 border border-border rounded-md focus:ring-2 focus:ring-accent outline-none">
                  <option value="No">No</option>
                  <option value="Yes">Yes</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-primary mb-2">Transportation Required?</label>
                <select className="w-full px-4 py-2 border border-border rounded-md focus:ring-2 focus:ring-accent outline-none">
                  <option value="No">No</option>
                  <option value="Yes">Yes</option>
                </select>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-semibold text-primary mb-2">Additional Requirements / Specific Skills</label>
              <textarea rows={4} className="w-full px-4 py-2 border border-border rounded-md focus:ring-2 focus:ring-accent outline-none"></textarea>
            </div>

            <Button type="submit" variant="primary" className="w-full md:w-auto px-8">
              SUBMIT MANPOWER REQUEST
            </Button>
          </form>
        </div>

        <div className="lg:col-span-1">
          <div className="bg-primary text-white p-8 rounded-xl shadow-lg sticky top-24">
            <h3 className="text-xl font-bold mb-6 text-accent">Why share your requirement with us?</h3>
            <ul className="space-y-4 mb-8">
              {reasons.map((reason) => (
                <li key={reason} className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-accent mr-3 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-300 font-medium">{reason}</span>
                </li>
              ))}
            </ul>
            <hr className="border-secondary mb-6" />
            <h4 className="font-bold text-sm text-gray-400 uppercase tracking-wider mb-3">Your requirement helps us understand:</h4>
            <div className="flex flex-wrap gap-2">
              {["Workforce size", "Job roles", "Required skills", "Location", "Shift pattern", "Timeline"].map((tag) => (
                <span key={tag} className="px-3 py-1 bg-secondary rounded-full text-xs font-semibold text-white">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, ExternalLink, Building2, Factory, Send } from 'lucide-react';
import { contactInfo } from '../data/siteData';

export default function Contact() {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    service: '',
    quantity: '',
    location: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Full Name is required';
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone Number is required';
    } else if (!/^[0-9+\s-]{10,15}$/.test(formData.phone)) {
      newErrors.phone = 'Invalid phone number format';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email Address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email address format';
    }
    if (!formData.service) newErrors.service = 'Please select an enquiry type';
    if (!formData.quantity.trim()) newErrors.quantity = 'Quantity or capacity is required';
    if (!formData.location.trim()) newErrors.location = 'Delivery location is required';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const enquiryText = [
    'Enquiry for Vertex Workforce Solutions',
    'Name: ' + formData.fullName, 'Phone: ' + formData.phone,
    'Email: ' + formData.email, 'Enquiry: ' + formData.service,
    'Quantity / capacity: ' + formData.quantity,
    'Delivery location: ' + formData.location, 'Message: ' + formData.message,
  ].join('\n');
  const [copied, setCopied] = useState(false);
  const handleSubmit = (e) => { e.preventDefault(); if (validate()) setSubmitted(true); };
  const copyEnquiry = async () => {
    try { await navigator.clipboard.writeText(enquiryText); setCopied(true); }
    catch { setCopied(false); }
  };

  return (
    <main className="relative isolate overflow-hidden bg-white pt-32 pb-16 lg:pt-40 lg:pb-24">
      {/* Background Subtle Tech Grid (Exact match to Services/About) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-40"
        style={{
          backgroundImage:
            'linear-gradient(#f1f5f9 1px, transparent 1px), linear-gradient(90deg, #f1f5f9 1px, transparent 1px)',
          backgroundSize: '36px 36px',
          maskImage: 'linear-gradient(to bottom, black 40%, transparent Paper Mill)',
          WebkitMaskImage: 'linear-gradient(to bottom, black 40%, transparent Paper Mill)',
        }}
      />

      {/* Subtle Brand Accent Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-10 -translate-x-1/2 h-80 w-[600px] rounded-full bg-red-500/5 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 xl:px-6">
        
        {/* Single, Focused Header Area (Perfectly aligned with Services) */}
        <div className="mx-auto max-w-3xl text-center mb-16 lg:mb-20">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-1.5 shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-vertex-primary" />
            </span>
            <span className="text-[11px] font-bold uppercase tracking-widest text-gray-700">
              Contact Us
            </span>
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-vertex-black sm:text-5xl lg:text-6xl">
            Let’s Discuss Your <br className="hidden md:block" />
            <span className="text-vertex-primary">Product Requirements.</span>
          </h1>

          <p className="mt-5 text-base leading-relaxed text-vertex-dark-gray sm:text-lg">
            Contact Vertex Workforce Solutions for paper mill product details and purchase enquiries.
          </p>
        </div>

        {/* Main Contact Content */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          
          {/* Left Column: Contact Info */}
          <motion.div 
            className="lg:w-1/3"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <h2 className="text-3xl font-extrabold text-vertex-black mb-8 tracking-tight">Get in Touch</h2>
            
            <div className="space-y-8">
              <div className="flex items-start gap-5">
                <div className="w-14 h-14 rounded-xl bg-red-50 text-vertex-primary flex items-center justify-center shrink-0">
                  <Building2 size={26} strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-vertex-black mb-1">Proprietor</h3>
                  <p className="text-base text-vertex-dark-gray font-medium">{contactInfo.proprietor}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-5">
                <div className="w-14 h-14 rounded-xl bg-red-50 text-vertex-primary flex items-center justify-center shrink-0">
                  <ExternalLink size={26} strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-vertex-black mb-1">Company Profile</h3>
                  <a href={contactInfo.profileUrl} target="_blank" rel="noopener noreferrer" className="text-base text-vertex-primary font-medium underline underline-offset-4">Enquire on TradeIndia</a>
                </div>
              </div>
              
              <div className="flex items-start gap-5">
                <div className="w-14 h-14 rounded-xl bg-red-50 text-vertex-primary flex items-center justify-center shrink-0">
                  <MapPin size={26} strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-vertex-black mb-1">Address</h3>
                  <a 
                    href={`https://maps.google.com/?q=${encodeURIComponent(contactInfo.address)}`} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-base text-vertex-dark-gray hover:text-vertex-primary transition-colors block leading-relaxed font-medium pr-4"
                  >
                    {contactInfo.address}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="w-14 h-14 rounded-xl bg-red-50 text-vertex-primary flex items-center justify-center shrink-0">
                  <Factory size={26} strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-vertex-black mb-1">Business Type</h3>
                  <p className="text-base text-vertex-dark-gray font-medium">
                    Manufacturer &amp; Supplier<br />
                    Paper Mill
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
          
          {/* Right Column: Form */}
          <motion.div 
            className="lg:w-2/3"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
          >
            <div className="bg-white rounded-[2rem] p-8 md:p-10 border border-gray-200 shadow-xl shadow-gray-200/50 relative overflow-hidden">
              {/* Subtle top border accent */}
              <div className="absolute top-0 left-0 w-full h-1 bg-vertex-primary" />
              
              <h2 className="text-2xl sm:text-3xl font-extrabold text-vertex-black mb-8 tracking-tight mt-2">Send an Enquiry</h2>
              
              {submitted ? (
                <div className="bg-green-50 border border-green-100 text-green-800 rounded-2xl p-10 text-center shadow-sm">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
                    <Send className="text-green-600" size={32} />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">Your enquiry is ready.</h3>
                  <p className="text-green-700 font-medium mb-5">Copy your enquiry, then open our TradeIndia profile and use Send Inquiry to submit it. Your enquiry has not been sent yet.</p>
                  <textarea aria-label="Prepared enquiry" readOnly value={enquiryText} rows={10} className="w-full rounded-xl border border-green-200 bg-white p-4 text-left text-sm text-vertex-charcoal" />
                  <div className="mt-5 flex flex-wrap justify-center gap-3">
                    <button type="button" onClick={copyEnquiry} className="rounded-xl bg-vertex-primary px-5 py-3 text-white">{copied ? 'Copied' : 'Copy enquiry'}</button>
                    <a href={contactInfo.profileUrl} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-green-700 px-5 py-3">Open TradeIndia</a>
                    <button type="button" onClick={() => setSubmitted(false)} className="px-5 py-3 underline">Edit enquiry</button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <p className="text-sm text-vertex-dark-gray">Prepare your message here, then send it through our TradeIndia company profile.</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="fullName" className="block text-sm font-bold text-vertex-black mb-2">Full Name <span className="text-vertex-primary">*</span></label>
                      <input 
                        type="text" 
                        id="fullName" 
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        className={`w-full px-5 py-4 rounded-xl border ${errors.fullName ? 'border-vertex-primary bg-red-50/30' : 'border-gray-200'} bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-100 focus:border-vertex-primary transition-all font-medium text-vertex-black`}
                        placeholder="John Doe"
                      />
                      {errors.fullName && <p className="text-vertex-primary text-xs font-bold mt-2">{errors.fullName}</p>}
                    </div>
                    
                    <div>
                      <label htmlFor="phone" className="block text-sm font-bold text-vertex-black mb-2">Phone Number <span className="text-vertex-primary">*</span></label>
                      <input 
                        type="tel" 
                        id="phone" 
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className={`w-full px-5 py-4 rounded-xl border ${errors.phone ? 'border-vertex-primary bg-red-50/30' : 'border-gray-200'} bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-100 focus:border-vertex-primary transition-all font-medium text-vertex-black`}
                        placeholder="+91 XXXXXXXXXX"
                      />
                      {errors.phone && <p className="text-vertex-primary text-xs font-bold mt-2">{errors.phone}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="email" className="block text-sm font-bold text-vertex-black mb-2">Email Address <span className="text-vertex-primary">*</span></label>
                      <input 
                        type="email" 
                        id="email" 
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={`w-full px-5 py-4 rounded-xl border ${errors.email ? 'border-vertex-primary bg-red-50/30' : 'border-gray-200'} bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-100 focus:border-vertex-primary transition-all font-medium text-vertex-black`}
                        placeholder="john@example.com"
                      />
                      {errors.email && <p className="text-vertex-primary text-xs font-bold mt-2">{errors.email}</p>}
                    </div>
                    
                    <div>
                      <label htmlFor="service" className="block text-sm font-bold text-vertex-black mb-2">Enquiry Type <span className="text-vertex-primary">*</span></label>
                      <select 
                        id="service" 
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className={`w-full px-5 py-4 rounded-xl border ${errors.service ? 'border-vertex-primary bg-red-50/30' : 'border-gray-200'} bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-100 focus:border-vertex-primary transition-all font-medium ${formData.service ? 'text-vertex-black' : 'text-gray-400'}`}
                      >
                        <option value="">Select an enquiry type</option>
                        <option value="Paper Mill">Paper Mill</option><option value="Bulk Purchase">Bulk Purchase</option><option value="Product Specifications">Product Specifications</option><option value="Other Requirement">Other Requirement</option>
                      </select>
                      {errors.service && <p className="text-vertex-primary text-xs font-bold mt-2">{errors.service}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="quantity" className="block text-sm font-bold text-vertex-black mb-2">Quantity / Capacity <span className="text-vertex-primary">*</span></label>
                      <input 
                        type="text" 
                        id="quantity" 
                        name="quantity"
                        value={formData.quantity}
                        onChange={handleChange}
                        className={`w-full px-5 py-4 rounded-xl border ${errors.quantity ? 'border-vertex-primary bg-red-50/30' : 'border-gray-200'} bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-100 focus:border-vertex-primary transition-all font-medium text-vertex-black`}
                        placeholder="E.g., 1 unit; include capacity if known"
                      />
                      {errors.quantity && <p className="text-vertex-primary text-xs font-bold mt-2">{errors.quantity}</p>}
                    </div>
                    
                    <div>
                      <label htmlFor="location" className="block text-sm font-bold text-vertex-black mb-2">Delivery Location <span className="text-vertex-primary">*</span></label>
                      <input 
                        type="text" 
                        id="location" 
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        className={`w-full px-5 py-4 rounded-xl border ${errors.location ? 'border-vertex-primary bg-red-50/30' : 'border-gray-200'} bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-100 focus:border-vertex-primary transition-all font-medium text-vertex-black`}
                        placeholder="City, Area, or Pin Code"
                      />
                      {errors.location && <p className="text-vertex-primary text-xs font-bold mt-2">{errors.location}</p>}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-bold text-vertex-black mb-2">Message <span className="text-vertex-primary">*</span></label>
                    <textarea 
                      id="message" 
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows="4"
                      className={`w-full px-5 py-4 rounded-xl border ${errors.message ? 'border-vertex-primary bg-red-50/30' : 'border-gray-200'} bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-100 focus:border-vertex-primary transition-all resize-none font-medium text-vertex-black`}
                      placeholder="Please describe your requirements in detail..."
                    ></textarea>
                    {errors.message && <p className="text-vertex-primary text-xs font-bold mt-2">{errors.message}</p>}
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-vertex-primary text-white font-bold py-4 lg:py-5 rounded-xl hover:bg-red-700 transition-all duration-300 shadow-[0_8px_25px_rgba(220,38,38,0.2)] hover:shadow-[0_12px_35px_rgba(220,38,38,0.3)] outline-none focus-visible:ring-2 focus-visible:ring-vertex-primary focus-visible:ring-offset-2 flex items-center justify-center gap-3 text-lg"
                  >
                    <span>Prepare Enquiry</span>
                    <Send size={20} />
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
}

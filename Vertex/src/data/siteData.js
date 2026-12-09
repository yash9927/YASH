import { Factory, Package, ClipboardList, Settings, MapPin, Building2 } from 'lucide-react';
// Verified company facts: https://www.tradeindia.com/vertex-industries-10549694/
export const navigationLinks = [
{ name: 'Home', path: '/' }, { name: 'About', path: '/about' },
{ name: 'Products & Enquiries', path: '/products' }, { name: 'FAQ', path: '/faq' }, { name: 'Contact', path: '/contact' }];
export const contactInfo = { proprietor: 'Mr. Mandeep Singh', profileUrl: 'https://www.tradeindia.com/vertex-industries-10549694/', address: 'Plot No. 15/A, Dhanda Complex, New Industrial Town, Faridabad, Haryana, 121001, India' };
export const services = [
{ id: 'paper-mill', title: 'Paper Mill', icon: Factory, description: 'Explore our listed product category and discuss your paper mill requirement.', benefits: ['Share your application', 'Specify required capacity', 'Request product details', 'Confirm availability'] },
{ id: 'bulk-enquiry', title: 'Bulk Purchase Enquiries', icon: Package, description: 'Planning a bulk purchase? Send the quantity and delivery destination with your enquiry.', benefits: ['Required quantity', 'Delivery destination', 'Target purchase date', 'Quotation request'] },
{ id: 'product-details', title: 'Product Specifications', icon: Settings, description: 'Ask for specifications to help assess suitability for your production needs.', benefits: ['Application details', 'Capacity requirements', 'Site considerations', 'Technical questions'] }];
export const processSteps = [
{ id: '01', title: 'Describe Your Requirement', description: 'Note the product, intended application and capacity you need.' },
{ id: '02', title: 'Prepare Your Enquiry', description: 'Include quantity, delivery location and any technical questions.' },
{ id: '03', title: 'Contact Vertex', description: 'Send your enquiry through our TradeIndia company profile.' },
{ id: '04', title: 'Confirm the Details', description: 'Discuss specifications, pricing and delivery terms before placing an order.' }];
export const industries = [
{ name: 'Product Requirements', icon: Factory, description: 'Tell us about your paper mill application and required capacity.' },
{ name: 'Purchase Planning', icon: ClipboardList, description: 'Include your quantity and preferred purchase timeline.' },
{ name: 'Delivery Location', icon: MapPin, description: 'Share the destination and site details when requesting a quotation.' }];
export const companyHighlights = [
{ name: 'Our Business', text: 'Manufacturer & Supplier', icon: Factory },
{ name: 'Our Location', text: 'Faridabad, Haryana', icon: Building2 },
{ name: 'Our Proprietor', text: 'Mr. Mandeep Singh', icon: ClipboardList }];
export const faqs = [
{ question: 'What does Vertex Workforce Solutions supply?', answer: 'Our TradeIndia profile lists paper mill as our product category. Contact us for specific product details and availability.' },
{ question: 'Where is Vertex Workforce Solutions located?', answer: contactInfo.address },
{ question: 'Who is the proprietor?', answer: 'Mr. Mandeep Singh is the proprietor of Vertex Workforce Solutions.' },
{ question: 'What is the business type?', answer: 'Vertex Workforce Solutions is listed as a manufacturer and supplier.' },
{ question: 'When was the company registered on TradeIndia?', answer: 'The company profile states that Vertex Workforce Solutions registered on TradeIndia in 2016.' },
{ question: 'How can I request a quotation?', answer: 'Use our TradeIndia profile to send an enquiry. Include your product requirement, quantity, technical specifications and delivery location.' },
{ question: 'Where can I confirm prices and delivery terms?', answer: 'Please confirm current prices, availability, payment terms and delivery timelines directly with Vertex Workforce Solutions before ordering.' }];

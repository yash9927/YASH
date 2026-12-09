import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import Section from '../ui/Section';

const features = [
  "Trained and Product Category",
  "Paper Mill Product Category",
  "Faridabad, Haryana",
  "Registered on TradeIndia in 2016",
  "Product and Purchase Enquiries",
  "Direct Company Contact"
];

export default function WhyChooseUs({ label, heading, description }) {
  return (
    <Section bg="white">
      <div className="flex flex-col lg:flex-row gap-12 items-center">
        <motion.div 
          className="lg:w-1/2"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
        >
          {label && (
            <span className="text-vertex-primary font-semibold tracking-wider uppercase text-sm mb-4 block">
              {label}
            </span>
          )}
          <h2 className="text-3xl md:text-4xl font-bold mb-6">{heading}</h2>
          <p className="text-lg text-vertex-dark-gray mb-8">
            {description}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {features.map((feature, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <CheckCircle2 className="text-vertex-primary shrink-0 mt-1" size={20} />
                <span className="text-vertex-black font-medium">{feature}</span>
              </div>
            ))}
          </div>
        </motion.div>
        
        <motion.div 
          className="lg:w-1/2 w-full"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
        >
          <div className="bg-vertex-soft rounded-3xl p-8 md:p-12 border border-vertex-light-gray relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-vertex-primary opacity-5 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-vertex-primary opacity-5 rounded-full translate-y-1/2 -translate-x-1/2" />
            
            <div className="relative z-10">
              <h3 className="text-2xl font-bold mb-4">Discuss Your Next Requirement</h3>
              <p className="text-vertex-dark-gray mb-6">
                Include the application, capacity and specifications you have in mind. Confirm product suitability and purchase terms directly before placing an order.
              </p>
              <div className="flex flex-col gap-4">
                <div className="bg-white p-4 rounded-xl shadow-sm border border-vertex-light-gray">
                  <div className="font-bold text-xl text-vertex-primary mb-1">Paper Mill</div>
                  <div className="text-sm font-medium text-vertex-charcoal">Product Category</div>
                </div>
                <div className="bg-white p-4 rounded-xl shadow-sm border border-vertex-light-gray">
                  <div className="font-bold text-xl text-vertex-primary mb-1">Faridabad</div>
                  <div className="text-sm font-medium text-vertex-charcoal">Haryana, India</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}

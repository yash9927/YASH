import { CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function TrustStrip() {
  const points = [
    "Contract Staffing",
    "Industrial Workforce",
    "Warehouse Manpower",
    "Payroll Coordination",
    "Compliance Support",
    "Replacement Assistance"
  ];

  return (
    <div className="bg-primary border-t border-secondary text-white py-6">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <p className="text-gray-300 font-medium mb-4 md:mb-0 md:mr-8 text-center md:text-left">
            Supporting Workforce Requirements Across Growing Businesses
          </p>
          
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-3">
            {points.map((point, index) => (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                key={point} 
                className="flex items-center text-sm font-medium text-gray-200"
              >
                <CheckCircle2 className="w-4 h-4 text-accent mr-2" />
                {point}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

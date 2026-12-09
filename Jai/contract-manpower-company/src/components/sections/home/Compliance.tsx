import Button from '../../ui/Button';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

export default function Compliance() {
  const points = [
    "Employee Documentation",
    "Attendance Records",
    "Payroll Inputs",
    "Workforce Records",
    "Statutory Documentation Support",
    "Client Reporting"
  ];

  return (
    <section className="py-24 bg-[#FFF9F3] border-y border-accent/20">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-primary">Structured Workforce Administration</h2>
            <p className="text-lg text-muted leading-relaxed mb-10">
              Contract workforce operations involve documentation, attendance records, payroll inputs and applicable statutory requirements. Our structured processes are designed to help clients maintain organized workforce administration.
            </p>
            <Button to="/contact" variant="primary" className="font-bold">
              DISCUSS YOUR REQUIREMENT
            </Button>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {points.map((point, index) => (
              <motion.div
                key={point}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
                className="flex items-start bg-white p-6 rounded-lg border border-border shadow-sm hover:border-accent/50 transition-colors"
              >
                <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0 mr-4 mt-0.5" />
                <span className="font-medium text-primary">{point}</span>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CTASection() {
  return (
    <section className="bg-primary text-white py-20">
      <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Need Manpower for Your Business?</h2>
          <p className="text-xl text-gray-300 mb-10">
            Tell us your workforce requirement, location, roles and expected deployment timeline. Our team will help you plan the next step.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/request-manpower" 
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold rounded-md bg-accent text-primary hover:bg-yellow-500 transition-colors shadow-lg hover:shadow-xl"
            >
              REQUEST MANPOWER <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <Link 
              to="/contact" 
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold rounded-md border-2 border-white text-white hover:bg-white hover:text-primary transition-colors shadow-lg hover:shadow-xl"
            >
              CALL OUR TEAM
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

import SectionHeading from '../../ui/SectionHeading';
import Card from '../../ui/Card';
import { services } from '../../../data/services';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function ServicesGrid() {
  return (
    <section className="py-20 bg-soft">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        <SectionHeading 
          title="Manpower Solutions Built Around Your Business"
          subtitle="From production floors to warehouses and support operations, Jay Mata Di Corporate provides workforce solutions based on the roles, skills, locations and workforce volumes our clients require."
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05, duration: 0.4 }}
              >
                <Card className="h-full flex flex-col group cursor-pointer hover:border-primary/30">
                  <div className="w-12 h-12 bg-primary/5 rounded-lg flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-primary mb-3">
                    {service.title}
                  </h3>
                  <p className="text-muted flex-grow mb-6">
                    {service.description}
                  </p>
                  <Link to={`/services`} className="flex items-center text-accent font-semibold group-hover:text-primary transition-colors">
                    Learn More <ArrowRight className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

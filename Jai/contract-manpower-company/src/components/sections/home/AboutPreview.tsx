import SectionHeading from '../../ui/SectionHeading';
import Button from '../../ui/Button';
import { CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AboutPreview() {
  const points = [
    "Reliable Workforce",
    "Responsive Support",
    "Structured Processes"
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div>
            <SectionHeading 
              alignment="left"
              title="Your Workforce Partner Beyond Recruitment"
            />
            
            <div className="space-y-6 text-muted text-lg leading-relaxed mb-8">
              <p>
                At Jay Mata Di Corporate, we understand that finding workers is only one part of managing a dependable workforce. Businesses also need structured deployment, documentation, attendance coordination, workforce administration and responsive support.
              </p>
              <p>
                Our approach combines manpower sourcing with practical workforce coordination so that our clients can focus on production, operations and business growth while we support the people behind those operations.
              </p>
              <p>
                We work with businesses that require flexible manpower capacity for regular operations, expansion, seasonal demand and project-based requirements.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 sm:items-center mb-10">
              {points.map((point) => (
                <div key={point} className="flex items-center text-primary font-semibold">
                  <CheckCircle className="w-5 h-5 text-accent mr-2" />
                  {point}
                </div>
              ))}
            </div>

            <Button to="/about" variant="outline">
              ABOUT JAY MATA DI CORPORATE
            </Button>
          </div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative h-[500px]"
          >
            <img 
              src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&q=80&w=800" 
              alt="Professional Industrial Workforce" 
              className="w-full h-full object-cover rounded-xl shadow-lg"
            />
            
            <div className="absolute -bottom-8 -left-8 bg-primary text-white p-6 rounded-lg shadow-xl max-w-[250px] hidden md:block">
              <div className="text-3xl font-bold text-accent mb-2">100%</div>
              <p className="text-sm text-gray-300">Committed to operational excellence and workforce reliability.</p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

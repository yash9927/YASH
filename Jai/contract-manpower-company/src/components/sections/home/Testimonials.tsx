import SectionHeading from '../../ui/SectionHeading';
import Card from '../../ui/Card';
import { testimonials } from '../../../data/testimonials';
import { Quote } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Testimonials() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        <SectionHeading 
          title="One Workforce Partner. Multiple Operational Needs."
          alignment="center"
        />
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
            >
              <Card className="h-full flex flex-col bg-soft border-transparent hover:border-border transition-colors">
                <Quote className="w-10 h-10 text-primary/20 mb-4" />
                <p className="text-muted italic flex-grow mb-6 leading-relaxed">
                  "{testimonial.quote}"
                </p>
                <div>
                  <h4 className="font-bold text-primary">{testimonial.author}</h4>
                  <p className="text-sm text-accent font-medium">{testimonial.company}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
        
        <p className="text-center text-xs text-gray-400 mt-10 italic">
          *These are demonstration testimonials, illustrating typical client outcomes.
        </p>
      </div>
    </section>
  );
}

import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { contactInfo } from '../../data/siteData';
import Section from '../ui/Section';

export default function CTA({ heading, description, buttons }) {
  return (
    <Section bg="soft" className="text-center">
      <motion.div 
        className="max-w-3xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-6">{heading}</h2>
        <p className="text-lg text-vertex-dark-gray mb-10">
          {description}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          {buttons && buttons.map((btn, idx) => (
            btn.type === 'primary' ? (
              <Link 
                key={idx}
                to={btn.link || '/contact'} 
                className="w-full sm:w-auto bg-vertex-primary text-white px-8 py-3 rounded-full font-medium hover:bg-vertex-dark transition-colors outline-none focus-visible:ring-2 focus-visible:ring-vertex-dark focus-visible:ring-offset-2"
              >
                {btn.text}
              </Link>
            ) : (
              <a 
                key={idx}
                href={btn.href || contactInfo.profileUrl} 
                className="w-full sm:w-auto bg-white text-vertex-primary border-2 border-vertex-primary px-8 py-3 rounded-full font-medium hover:bg-vertex-soft transition-colors outline-none focus-visible:ring-2 focus-visible:ring-vertex-primary focus-visible:ring-offset-2"
              >
                {btn.text}
              </a>
            )
          ))}
        </div>
      </motion.div>
    </Section>
  );
}

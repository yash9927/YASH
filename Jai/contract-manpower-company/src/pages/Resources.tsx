import PageHero from '../components/layout/PageHero';
import { resources } from '../data/resources';
import Card from '../components/ui/Card';
import { ArrowRight, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function Resources() {
  return (
    <div className="bg-soft min-h-screen pb-20">
      <PageHero 
        title="Workforce & Industry Insights" 
        description="Articles and resources on contract staffing, operational efficiency, and workforce management."
      />
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {resources.map((resource, index) => (
            <motion.div
              key={resource.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
            >
              <Card className="h-full flex flex-col group hover:border-accent cursor-pointer bg-white transition-all">
                <div className="flex justify-between items-center mb-4 text-xs font-semibold text-muted uppercase tracking-wider">
                  <span className="text-accent bg-accent/10 px-3 py-1 rounded-full">{resource.category}</span>
                  <span className="flex items-center"><Calendar className="w-3 h-3 mr-1" /> {resource.date}</span>
                </div>
                <h3 className="text-xl font-bold text-primary mb-3 leading-snug group-hover:text-accent transition-colors">
                  {resource.title}
                </h3>
                <p className="text-muted flex-grow mb-6 line-clamp-2">
                  {resource.description}
                </p>
                <Link to={`/resources`} className="flex items-center text-primary font-bold group-hover:text-accent transition-colors">
                  Read Article <ArrowRight className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" />
                </Link>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

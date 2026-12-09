import React from 'react';
import Card from '../ui/Card';

const ServicesGrid = ({ tag, title, description, services, icon: Icon, bgClass = 'bg-brand-light' }) => {
  return (
    <section className={`${bgClass} py-16 md:py-24`}>
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        <div className="text-center mb-12 animate-fade-rise">
          {tag && (
            <span className="text-sm font-semibold uppercase tracking-wider text-brand-cyan mb-4 block">
              {tag}
            </span>
          )}
          <h2 className="text-3xl md:text-4xl font-bold text-brand-charcoal mb-4">
            {title}
          </h2>
          {description && (
            <p className="text-base leading-relaxed text-gray-600 max-w-2xl mx-auto">
              {description}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => (
            <div 
              key={idx} 
              className="animate-fade-rise h-full"
              style={{ animationDelay: `${(idx % 6) * 60}ms` }}
            >
              <Card title={service} icon={Icon} />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ServicesGrid;

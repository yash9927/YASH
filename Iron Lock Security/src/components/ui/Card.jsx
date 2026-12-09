import React from 'react';

const Card = ({ icon: Icon, title, className = '' }) => {
  return (
    <div className={`flex flex-col bg-white border border-gray-200 rounded-md p-6 transition-all duration-200 hover:border-brand-cyan/50 hover:shadow-md h-full ${className}`}>
      {Icon && (
        <div className="w-12 h-12 bg-brand-light rounded-md flex items-center justify-center mb-4 text-brand-navy">
          <Icon size={24} />
        </div>
      )}
      <h3 className="font-semibold text-lg text-brand-charcoal">{title}</h3>
    </div>
  );
};

export default Card;

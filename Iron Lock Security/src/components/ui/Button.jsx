import React from 'react';

const Button = ({ variant = 'primary', className = '', children, ...props }) => {
  const baseStyles = "inline-flex items-center justify-center h-11 md:h-12 px-6 rounded-md font-semibold transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan focus-visible:ring-offset-2";
  
  const variants = {
    primary: "bg-brand-navy text-white hover:bg-brand-navy/90 border border-transparent",
    outline: "bg-transparent border border-brand-navy text-brand-navy hover:bg-brand-navy/5"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;

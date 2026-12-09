import React, { forwardRef } from 'react';

const Input = forwardRef(({ type = 'text', className = '', ...props }, ref) => {
  if (type === 'textarea') {
    return (
      <textarea
        ref={ref}
        className={`w-full border border-gray-300 rounded-md p-3 text-brand-charcoal placeholder-gray-400 focus:outline-none focus:border-brand-cyan focus:ring-1 focus:ring-brand-cyan transition-colors duration-200 ${className}`}
        {...props}
      />
    );
  }

  return (
    <input
      type={type}
      ref={ref}
      className={`w-full h-11 border border-gray-300 rounded-md px-3 text-brand-charcoal placeholder-gray-400 focus:outline-none focus:border-brand-cyan focus:ring-1 focus:ring-brand-cyan transition-colors duration-200 ${className}`}
      {...props}
    />
  );
});

Input.displayName = 'Input';

export default Input;

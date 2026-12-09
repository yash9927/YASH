import { Link } from 'react-router-dom';
import { cn } from '../../lib/utils';
import { motion } from 'framer-motion';
import type { HTMLMotionProps } from 'framer-motion';
import type { ReactNode } from 'react';

interface ButtonProps extends Omit<HTMLMotionProps<"button">, "to" | "children"> {
  variant?: 'primary' | 'secondary' | 'outline';
  to?: string;
  className?: string;
  children?: ReactNode;
}

export default function Button({ variant = 'primary', to, className, children, ...props }: ButtonProps) {
  const baseStyles = "inline-flex items-center justify-center px-6 py-3 font-semibold rounded-md transition-all duration-300";
  
  const variants = {
    primary: "bg-primary text-white hover:bg-secondary shadow-md hover:shadow-lg",
    secondary: "bg-accent text-primary hover:bg-yellow-500 shadow-md",
    outline: "border-2 border-primary text-primary hover:bg-primary hover:text-white"
  };

  const classes = cn(baseStyles, variants[variant], className);

  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <motion.button whileTap={{ scale: 0.98 }} className={classes} {...props}>
      {children}
    </motion.button>
  );
}

import type { ReactNode } from 'react';
import { cn } from '../../lib/utils';
import { motion } from 'framer-motion';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export default function Card({ children, className, hover = true }: CardProps) {
  return (
    <motion.div 
      whileHover={hover ? { y: -5 } : {}}
      transition={{ duration: 0.2 }}
      className={cn(
        "bg-white rounded-lg border border-border p-6 shadow-sm",
        hover && "hover:shadow-md transition-shadow",
        className
      )}
    >
      {children}
    </motion.div>
  );
}

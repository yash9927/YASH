import { cn } from '../../lib/utils';
import { motion } from 'framer-motion';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  alignment?: 'left' | 'center';
  className?: string;
}

export default function SectionHeading({ title, subtitle, eyebrow, alignment = 'center', className }: SectionHeadingProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={cn("mb-12", alignment === 'center' ? 'text-center' : 'text-left', className)}
    >
      {eyebrow && <span className="text-accent font-semibold tracking-wider uppercase text-sm mb-2 block">{eyebrow}</span>}
      <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">{title}</h2>
      {subtitle && <p className="text-lg text-muted max-w-3xl mx-auto">{subtitle}</p>}
    </motion.div>
  );
}

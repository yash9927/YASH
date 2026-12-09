import { motion } from 'framer-motion';

export default function InnerPageHero({ label, heading, description, breadcrumb }) {
  return (
    <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 bg-vertex-soft overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-vertex-primary font-semibold tracking-wider uppercase text-sm mb-4 block">
              {label}
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-vertex-black mb-6 leading-tight">
              {heading}
            </h1>
            <p className="text-lg md:text-xl text-vertex-dark-gray mb-8">
              {description}
            </p>
            <div className="text-sm font-medium text-vertex-charcoal">
              {breadcrumb}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

import type { ReactNode } from 'react';

interface PageHeroProps {
  title: string;
  description?: string;
  children?: ReactNode;
}

export default function PageHero({ title, description, children }: PageHeroProps) {
  return (
    <div className="bg-primary text-white py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">{title}</h1>
        {description && (
          <p className="text-xl text-gray-300 max-w-3xl mb-8">
            {description}
          </p>
        )}
        {children}
      </div>
    </div>
  );
}

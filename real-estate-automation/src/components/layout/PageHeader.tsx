import type { ReactNode } from 'react';
import { cn } from "../../lib/utils/utils";

interface PageHeaderProps {
  title: string;
  description?: string;
  children?: ReactNode; // Actions area
  actions?: ReactNode; // Alternative actions area
  className?: string;
  breadcrumb?: ReactNode;
}

export function PageHeader({ title, description, children, actions, className, breadcrumb }: PageHeaderProps) {
  return (
    <div className={cn("mb-8 flex flex-col md:flex-row md:items-start justify-between gap-4 w-full", className)}>
      <div className="flex flex-col gap-1.5">
        {breadcrumb && <div className="mb-2">{breadcrumb}</div>}
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-text-primary">
          {title}
        </h1>
        {description && (
          <p className="text-sm md:text-base text-text-secondary max-w-[600px] leading-relaxed">
            {description}
          </p>
        )}
      </div>
      
      {(children || actions) && (
        <div className="flex flex-wrap items-center gap-3 shrink-0 self-start md:self-auto mt-2 md:mt-0">
          {children}
          {actions}
        </div>
      )}
    </div>
  );
}

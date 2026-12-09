import { MoreHorizontal, Download, Maximize2 } from 'lucide-react';
import type { ReactNode } from 'react';

export function ChartCard({ title, subtitle, children, className = '' }: { title: string; subtitle?: string; children: ReactNode; className?: string }) {
  return (
    <div className={`bg-surface border border-border/50 rounded-2xl p-5 shadow-sm flex flex-col ${className}`}>
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-sm font-bold text-text-primary">{title}</h3>
          {subtitle && <p className="text-[10px] text-text-secondary mt-0.5 uppercase tracking-wider">{subtitle}</p>}
        </div>
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button className="p-1.5 text-text-secondary hover:text-brand-purple hover:bg-brand-purple/10 rounded-lg transition-colors">
            <Download className="w-3.5 h-3.5" />
          </button>
          <button className="p-1.5 text-text-secondary hover:text-brand-purple hover:bg-brand-purple/10 rounded-lg transition-colors">
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
          <button className="p-1.5 text-text-secondary hover:text-brand-purple hover:bg-brand-purple/10 rounded-lg transition-colors">
            <MoreHorizontal className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
      <div className="flex-1 w-full min-h-[250px]">
        {children}
      </div>
    </div>
  );
}

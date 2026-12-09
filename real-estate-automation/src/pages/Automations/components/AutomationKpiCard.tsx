import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { cn } from '../../../lib/utils/utils';

interface AutomationKpiCardProps {
  title: string;
  value: string;
  change: string;
  trend: 'up' | 'down';
  icon: React.ReactNode;
}

export function AutomationKpiCard({ title, value, change, trend, icon }: AutomationKpiCardProps) {
  return (
    <div className="bg-surface border border-border/50 rounded-xl p-5 flex flex-col gap-3 shadow-sm hover:-translate-y-1 transition-transform duration-300">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-text-secondary">{title}</p>
        <div className="p-2 rounded-lg bg-surface border border-border">
          {icon}
        </div>
      </div>
      <div className="flex items-end gap-3 mt-1">
        <h4 className="text-3xl font-bold text-text-primary">{value}</h4>
        <div className={cn(
          "flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-md mb-1",
          trend === 'up' ? "text-success bg-success/10" : "text-danger bg-danger/10"
        )}>
          {trend === 'up' ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
          {change}
        </div>
      </div>
    </div>
  );
}

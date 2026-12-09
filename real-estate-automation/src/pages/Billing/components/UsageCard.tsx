
import { motion } from 'framer-motion';
import { cn } from '../../../lib/utils/utils';
import type { UsageMetric } from '../../../mock/billing/types';

interface UsageCardProps {
  metrics: UsageMetric[];
}

export function UsageCard({ metrics }: UsageCardProps) {
  return (
    <div className="bg-surface border border-border/50 rounded-xl p-5 shadow-sm">
      <h3 className="text-sm font-semibold text-text-primary mb-4">Current Usage</h3>
      <div className="space-y-5">
        {metrics.map((metric) => {
          const percent = Math.min((metric.used / metric.limit) * 100, 100);
          const isWarning = percent > 80;
          const isDanger = percent >= 100;
          
          let colorClass = "bg-primary";
          if (isDanger) colorClass = "bg-danger";
          else if (isWarning) colorClass = "bg-warning";

          return (
            <div key={metric.id}>
              <div className="flex justify-between items-end mb-2">
                <span className="text-sm font-medium text-text-primary">{metric.label}</span>
                <span className="text-xs text-text-secondary">
                  <span className="font-semibold text-text-primary">{metric.used}</span> / {metric.limit} {metric.unit || ''}
                </span>
              </div>
              <div className="h-2 w-full bg-border rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${percent}%` }}
                  transition={{ duration: 1, ease: 'easeOut' }}
                  className={cn("h-full rounded-full", colorClass)}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

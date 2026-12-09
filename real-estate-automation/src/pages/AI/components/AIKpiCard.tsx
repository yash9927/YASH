import { useEffect, useState } from 'react';
import { ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react';
import type { AIKPI } from '../../../mock/ai/types';
import { cn } from '../../../lib/utils/utils';
import { motion } from 'framer-motion';

export function AIKpiCard({ kpi }: { kpi: AIKPI }) {
  const [displayValue, setDisplayValue] = useState<string | number>('0');

  useEffect(() => {
    const timeout = setTimeout(() => {
      setDisplayValue(kpi.value);
    }, 100);
    return () => clearTimeout(timeout);
  }, [kpi.value]);

  const isPositive = kpi.percentChange > 0;
  const isNeutral = kpi.percentChange === 0;

  // For metrics like response time or handoffs, a decrease is considered "good"
  const isInverseMetric = kpi.label.includes('Time') || kpi.label.includes('Handoffs');
  const isGood = isInverseMetric ? !isPositive && !isNeutral : isPositive;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-surface border border-border/50 rounded-xl p-5 shadow-sm hover:-translate-y-1 transition-all duration-300"
    >
      <p className="text-xs font-semibold text-text-secondary uppercase tracking-wider mb-2">{kpi.label}</p>
      <div className="flex items-end justify-between">
        <div>
          <h3 className="text-2xl font-bold text-text-primary">
            {displayValue}
          </h3>
        </div>
        <div className={cn(
          "flex items-center gap-1 text-xs font-bold",
          isNeutral ? "text-text-secondary" : isGood ? "text-success" : "text-danger"
        )}>
          {isNeutral ? <Minus className="w-3 h-3" /> : isPositive ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
          {Math.abs(kpi.percentChange).toFixed(1)}%
        </div>
      </div>
    </motion.div>
  );
}

import { useEffect, useState } from 'react';
import { ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react';
import type { KPI } from '../../../mock/reports/types';
import { cn } from '../../../lib/utils/utils';
import { motion } from 'framer-motion';

interface ReportKpiCardProps {
  kpi: KPI;
}

export function ReportKpiCard({ kpi }: ReportKpiCardProps) {
  // Simple mock animation state
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    // Quick pseudo-animation for the value
    const timeout = setTimeout(() => {
      setDisplayValue(kpi.value);
    }, 100);
    return () => clearTimeout(timeout);
  }, [kpi.value]);

  const formatValue = (val: number, format: KPI['format']) => {
    if (format === 'currency') return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(val);
    if (format === 'percentage') return `${val}%`;
    if (format === 'compact') return new Intl.NumberFormat('en-IN', { notation: 'compact' }).format(val);
    return new Intl.NumberFormat('en-IN').format(val);
  };

  const change = kpi.value - kpi.previousValue;
  const percentChange = (change / kpi.previousValue) * 100;
  const isPositive = change > 0;
  const isNeutral = change === 0;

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
            {formatValue(displayValue, kpi.format)}
          </h3>
        </div>
        <div className={cn(
          "flex items-center gap-1 text-xs font-bold",
          isNeutral ? "text-text-secondary" : isPositive ? "text-success" : "text-danger"
        )}>
          {isNeutral ? <Minus className="w-3 h-3" /> : isPositive ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
          {Math.abs(percentChange).toFixed(1)}%
        </div>
      </div>
      <p className="text-[10px] text-text-secondary mt-2">
        vs prev. period ({formatValue(kpi.previousValue, kpi.format)})
      </p>
    </motion.div>
  );
}

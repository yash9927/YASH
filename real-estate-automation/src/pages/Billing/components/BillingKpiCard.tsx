
import { cn } from '../../../lib/utils/utils';

interface BillingKpiCardProps {
  label: string;
  value: string;
  icon: any;
  color: string;
  bg: string;
}

export function BillingKpiCard({ label, value, icon: Icon, color, bg }: BillingKpiCardProps) {
  return (
    <div className="bg-surface border border-border/50 rounded-xl p-4 flex flex-col gap-3 shadow-sm hover:-translate-y-1 transition-transform duration-300">
      <div className="flex items-center gap-3">
        <div className={cn("p-2 rounded-lg", bg)}>
          <Icon className={cn("w-5 h-5", color)} />
        </div>
        <p className="text-xs font-medium text-text-secondary uppercase tracking-wider">{label}</p>
      </div>
      <div>
        <h4 className="text-2xl font-bold text-text-primary">{value}</h4>
      </div>
    </div>
  );
}

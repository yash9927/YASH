import { Badge } from '../../../components/ui/badge';
import { Check } from 'lucide-react';
import type { LeadStatus } from '../../../lib/types/lead.types';

interface LeadStatusBadgeProps {
  status: LeadStatus;
}

const statusConfig: Record<LeadStatus, { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline' | 'success' | 'warning' }> = {
  new: { label: 'New', variant: 'default' },
  ai_handling: { label: 'AI Handling', variant: 'secondary' },
  hot: { label: 'Hot', variant: 'warning' },
  cold: { label: 'Cold', variant: 'outline' },
  booked: { label: 'Booked', variant: 'success' },
  closed_won: { label: 'Closed Won', variant: 'success' },
  closed_lost: { label: 'Closed Lost', variant: 'destructive' },
};

export function LeadStatusBadge({ status }: LeadStatusBadgeProps) {
  const config = statusConfig[status];
  
  return (
    <Badge variant={config.variant} className="flex items-center gap-1">
      {status === 'closed_won' && <Check className="w-3 h-3" />}
      {config.label}
    </Badge>
  );
}
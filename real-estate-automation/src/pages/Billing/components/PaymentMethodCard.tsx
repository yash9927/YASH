
import { CreditCard, Landmark, Trash2, Star } from 'lucide-react';
import type { PaymentMethod } from '../../../mock/billing/types';
import { cn } from '../../../lib/utils/utils';

interface PaymentMethodCardProps {
  method: PaymentMethod;
  onSetDefault: (id: string) => void;
  onRemove: (id: string) => void;
}

export function PaymentMethodCard({ method, onSetDefault, onRemove }: PaymentMethodCardProps) {
  const Icon = method.type === 'card' ? CreditCard : Landmark;

  return (
    <div className={cn(
      "bg-bg border rounded-lg p-4 flex items-center justify-between group transition-all",
      method.isDefault ? "border-primary/50 shadow-sm" : "border-border hover:border-border/80"
    )}>
      <div className="flex items-center gap-4">
        <div className="w-12 h-8 bg-surface border border-border/50 rounded flex items-center justify-center">
          <Icon className="w-5 h-5 text-text-secondary" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-text-primary">
              {method.brand || 'Bank Account'} ending in {method.last4}
            </span>
            {method.isDefault && (
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-primary/10 text-primary">
                DEFAULT
              </span>
            )}
          </div>
          {method.expMonth && method.expYear && (
            <p className="text-xs text-text-secondary mt-0.5">
              Expires {method.expMonth.toString().padStart(2, '0')}/{method.expYear}
            </p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
        {!method.isDefault && (
          <button 
            onClick={() => onSetDefault(method.id)}
            className="p-1.5 text-text-secondary hover:text-warning rounded hover:bg-surface" 
            title="Set as Default"
          >
            <Star className="w-4 h-4" />
          </button>
        )}
        <button 
          onClick={() => onRemove(method.id)}
          className="p-1.5 text-text-secondary hover:text-danger rounded hover:bg-danger/10" 
          title="Remove"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

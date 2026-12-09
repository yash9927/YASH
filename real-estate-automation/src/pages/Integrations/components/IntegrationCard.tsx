
import { Settings, ExternalLink, AlertCircle, CheckCircle2 } from 'lucide-react';
import type { Integration } from '../../../mock/integrations/types';
import { cn } from '../../../lib/utils/utils';

interface IntegrationCardProps {
  integration: Integration;
  onConnect: (integration: Integration) => void;
  onViewDetails: (id: string) => void;
}

export function IntegrationCard({ integration, onConnect, onViewDetails }: IntegrationCardProps) {
  const isConnected = integration.status === 'connected';
  const requiresAttention = integration.status === 'requires_attention';

  return (
    <div className={cn(
      "bg-surface border rounded-xl p-5 flex flex-col transition-all hover:-translate-y-1 group",
      requiresAttention ? "border-warning/50 shadow-sm" : 
      isConnected ? "border-primary/20 shadow-sm" : "border-border/50 hover:border-border/80"
    )}>
      <div className="flex items-start justify-between mb-4">
        <div className="w-12 h-12 bg-bg border border-border/50 rounded-lg flex items-center justify-center text-text-secondary">
          {/* Mock Logo Space */}
          <span className="font-bold text-lg">{integration.name.charAt(0)}</span>
        </div>
        <div>
          {isConnected ? (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-success/10 text-success uppercase tracking-wider border border-success/20">
              <CheckCircle2 className="w-3 h-3" /> Connected
            </span>
          ) : requiresAttention ? (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-warning/10 text-warning uppercase tracking-wider border border-warning/20">
              <AlertCircle className="w-3 h-3" /> Attention
            </span>
          ) : null}
        </div>
      </div>

      <h3 className="text-base font-bold text-text-primary">{integration.name}</h3>
      <p className="text-xs text-text-secondary mt-0.5 mb-3">by {integration.provider}</p>
      
      <p className="text-sm text-text-secondary flex-1 line-clamp-2 mb-4">
        {integration.description}
      </p>

      {isConnected || requiresAttention ? (
        <div className="pt-4 border-t border-border/50 flex items-center justify-between mt-auto">
          <div className="text-xs text-text-secondary truncate pr-2">
            {integration.connectedAccount}
          </div>
          <button 
            onClick={() => onViewDetails(integration.id)}
            className="p-1.5 text-text-secondary hover:text-text-primary hover:bg-surface-hover rounded transition-colors shrink-0"
            title="Configure"
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <div className="pt-4 border-t border-border/50 flex items-center justify-between mt-auto">
          <button 
            onClick={() => onConnect(integration)}
            className="px-4 py-1.5 bg-primary text-bg text-sm font-medium rounded-lg hover:bg-primary-hover transition-colors"
          >
            Connect
          </button>
          <button 
            className="p-1.5 text-text-secondary hover:text-text-primary hover:bg-surface-hover rounded transition-colors flex items-center gap-1 text-xs font-medium"
          >
            Learn More <ExternalLink className="w-3 h-3" />
          </button>
        </div>
      )}
    </div>
  );
}

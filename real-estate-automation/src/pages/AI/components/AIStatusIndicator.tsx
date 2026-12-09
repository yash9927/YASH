
import { Bot } from 'lucide-react';


export function AIStatusIndicator({ status = 'Online' }: { status?: 'Online' | 'Paused' | 'Processing' }) {
  return (
    <div className="flex items-center gap-3 bg-surface border border-border px-4 py-2 rounded-full shadow-sm w-fit">
      <div className="relative flex items-center justify-center w-6 h-6 rounded-full bg-primary/10">
        <Bot className="w-4 h-4 text-primary" />
        {status === 'Online' && (
          <span className="absolute top-0 right-0 w-2 h-2 bg-success rounded-full border border-surface"></span>
        )}
        {status === 'Processing' && (
          <span className="absolute top-0 right-0 w-2 h-2 bg-primary rounded-full border border-surface animate-ping"></span>
        )}
        {status === 'Paused' && (
          <span className="absolute top-0 right-0 w-2 h-2 bg-text-secondary rounded-full border border-surface"></span>
        )}
      </div>
      <div>
        <div className="flex items-center gap-2">
          <span className="text-sm font-bold text-text-primary">AI Assistant {status}</span>
        </div>
        <span className="text-xs text-text-secondary">Handling inbound conversations automatically</span>
      </div>
    </div>
  );
}

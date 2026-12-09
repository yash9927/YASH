import { MessageSquarePlus, Trash2, Download, Settings, History } from 'lucide-react';
import { Button } from '../../../components/ui/button';

export function AssistantHeader() {
  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
      <div>
        <h1 className="text-2xl font-display font-bold text-text-primary tracking-tight">AI Sales Assistant</h1>
        <p className="text-sm text-text-secondary mt-0.5">Your intelligent CRM assistant for sales, properties and customer success.</p>
      </div>

      <div className="flex items-center gap-2">
        <Button variant="ghost" size="sm" className="text-text-secondary hover:text-text-primary font-medium gap-1.5 h-10 px-3 rounded-xl hidden md:flex">
          <History className="w-4 h-4" /> History
        </Button>
        <Button variant="ghost" size="sm" className="text-text-secondary hover:text-danger font-medium gap-1.5 h-10 px-3 rounded-xl hidden md:flex">
          <Trash2 className="w-4 h-4" /> Clear Chat
        </Button>
        
        <div className="border-l border-border/50 pl-2 ml-1 flex items-center gap-2">
          <Button variant="outline" size="icon" className="rounded-xl border-border/50 shadow-sm text-text-secondary w-10 h-10 hidden sm:flex">
            <Download className="w-4 h-4" />
          </Button>
          <Button variant="outline" size="icon" className="rounded-xl border-border/50 shadow-sm text-text-secondary w-10 h-10 hidden sm:flex">
            <Settings className="w-4 h-4" />
          </Button>
          
          <Button className="gap-2 rounded-xl shadow-md bg-brand-purple text-white hover:bg-brand-purple/90 h-10 font-bold ml-1">
            <MessageSquarePlus className="w-4 h-4" /> New Conversation
          </Button>
        </div>
      </div>
    </div>
  );
}

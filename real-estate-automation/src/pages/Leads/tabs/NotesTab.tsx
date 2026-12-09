import { type Lead } from "../../../mock/leads/leads";
import { Button } from "../../../components/ui/button";
import { Pin, MoreHorizontal, MessageSquare, Search } from "lucide-react";

export function NotesTab({ lead }: { lead: Lead }) {
  return (
    <div className="space-y-6 flex flex-col h-full animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary group-focus-within:text-brand-purple" />
          <input 
            type="text" 
            placeholder="Search notes..." 
            className="w-full pl-10 h-10 rounded-xl bg-bg border border-border/50 focus:border-brand-purple focus:outline-none text-sm transition-all"
          />
        </div>
      </div>

      <div className="bg-bg border border-border/50 rounded-xl p-4 shadow-sm focus-within:border-brand-purple transition-all">
        <textarea 
          placeholder="Add a new note..." 
          className="w-full bg-transparent resize-none outline-none text-sm min-h-[80px]"
        />
        <div className="flex justify-between items-center pt-3 border-t border-border/50">
          <div className="flex gap-2">
            <button className="p-1.5 text-text-secondary hover:text-text-primary rounded hover:bg-surface-hover"><MessageSquare className="w-4 h-4" /></button>
          </div>
          <Button size="sm" className="bg-brand-purple text-bg rounded-lg h-8">Save Note</Button>
        </div>
      </div>

      <div className="space-y-4">
        {/* Pinned Note */}
        <div className="bg-amber-500/5 border border-amber-500/20 rounded-xl p-4 relative group">
          <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <button className="p-1 text-text-secondary hover:text-amber-500"><Pin className="w-3.5 h-3.5" /></button>
            <button className="p-1 text-text-secondary hover:text-text-primary"><MoreHorizontal className="w-3.5 h-3.5" /></button>
          </div>
          <div className="flex items-center gap-2 mb-2">
            <div className="w-6 h-6 rounded-full bg-brand-purple/20 flex items-center justify-center text-[10px] font-bold text-brand-purple">SJ</div>
            <span className="text-xs font-semibold text-text-primary">Sarah Jenkins</span>
            <span className="text-xs text-text-secondary">• Oct 20, 2023</span>
            <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-amber-500/20 text-amber-600 ml-2 flex items-center gap-1">
              <Pin className="w-3 h-3" /> Pinned
            </span>
          </div>
          <p className="text-sm text-text-secondary leading-relaxed">{lead.notes}</p>
        </div>
      </div>
    </div>
  );
}

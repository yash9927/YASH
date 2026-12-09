import { Send, Paperclip, Mic } from 'lucide-react';
import { useAIAssistant } from '../hooks/useAIAssistant';

export function ChatInput({ hook }: { hook: ReturnType<typeof useAIAssistant> }) {
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      hook.sendMessage(hook.input);
    }
  };

  return (
    <div className="p-4 border-t border-border/50 bg-bg">
      <div className="max-w-4xl mx-auto relative flex items-end bg-surface border border-border/50 rounded-2xl shadow-sm focus-within:border-brand-purple/50 focus-within:ring-1 focus-within:ring-brand-purple/50 transition-all">
        
        <div className="flex flex-col flex-1 pl-4 py-3">
          <textarea 
            value={hook.input}
            onChange={(e) => hook.setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask AI Assistant anything..."
            className="w-full bg-transparent border-none focus:outline-none text-sm text-text-primary placeholder:text-text-secondary resize-none max-h-32 min-h-[44px]"
            rows={1}
            disabled={hook.isTyping}
          />
        </div>

        <div className="flex items-center gap-1 pr-2 pb-2 pl-2">
          <button className="p-2 text-text-secondary hover:text-brand-purple hover:bg-brand-purple/10 rounded-xl transition-colors">
            <Paperclip className="w-4 h-4" />
          </button>
          <button className="p-2 text-text-secondary hover:text-brand-purple hover:bg-brand-purple/10 rounded-xl transition-colors">
            <Mic className="w-4 h-4" />
          </button>
          <div className="w-px h-4 bg-border/50 mx-1" />
          <button 
            onClick={() => hook.sendMessage(hook.input)}
            disabled={!hook.input.trim() || hook.isTyping}
            className={`p-2.5 rounded-xl transition-colors ${
              hook.input.trim() && !hook.isTyping 
                ? 'bg-brand-purple text-white hover:bg-brand-purple/90 shadow-md' 
                : 'bg-surface-hover text-text-secondary cursor-not-allowed'
            }`}
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
      <div className="text-center mt-3">
        <p className="text-[10px] text-text-secondary">AI Assistant can make mistakes. Verify important information.</p>
      </div>
    </div>
  );
}

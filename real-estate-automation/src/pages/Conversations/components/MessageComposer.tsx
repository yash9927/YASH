import { useState } from 'react';
import { Paperclip, Smile, Mic, Send, Zap } from 'lucide-react';
import { Button } from '../../../components/ui/button';

interface MessageComposerProps {
  onSendMessage: (text: string) => void;
}

export function MessageComposer({ onSendMessage }: MessageComposerProps) {
  const [text, setText] = useState('');

  const handleSend = () => {
    if (!text.trim()) return;
    onSendMessage(text);
    setText('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="p-4 bg-bg border-t border-border/50 sticky bottom-0 z-10">
      <div className="bg-surface border border-border/50 rounded-[20px] p-2 shadow-sm focus-within:ring-1 focus-within:ring-brand-purple/50 focus-within:border-brand-purple/50 transition-all">
        <textarea
          value={text}
          onChange={e => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type your message... (Press Enter to send)"
          className="w-full bg-transparent resize-none outline-none text-sm text-text-primary placeholder:text-text-secondary px-3 py-2 max-h-32 min-h-[44px]"
          rows={1}
        />
        
        <div className="flex items-center justify-between px-2 pt-2 border-t border-border/50 mt-1">
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" className="w-8 h-8 rounded-lg text-text-secondary hover:text-brand-purple hover:bg-brand-purple/5">
              <Paperclip className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="icon" className="w-8 h-8 rounded-lg text-text-secondary hover:text-brand-purple hover:bg-brand-purple/5">
              <Smile className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="icon" className="w-8 h-8 rounded-lg text-text-secondary hover:text-brand-purple hover:bg-brand-purple/5">
              <Mic className="w-4 h-4" />
            </Button>
            <div className="w-px h-4 bg-border/50 mx-1" />
            <Button variant="ghost" size="sm" className="h-8 rounded-lg text-xs font-semibold text-brand-purple gap-1.5 hover:bg-brand-purple/5">
              <Zap className="w-3.5 h-3.5 fill-brand-purple" /> AI Rewrite
            </Button>
          </div>
          
          <Button 
            onClick={handleSend}
            disabled={!text.trim()}
            className="w-8 h-8 rounded-lg bg-brand-purple text-white hover:bg-brand-purple/90 p-0 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
          >
            <Send className="w-4 h-4 ml-0.5" />
          </Button>
        </div>
      </div>
    </div>
  );
}

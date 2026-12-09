import { Copy, RefreshCw, ThumbsUp, ThumbsDown, User, Bot } from 'lucide-react';
import { type AIChatMessage } from '../../../mock/assistant/aiChats';


export function MessageBubble({ message }: { message: AIChatMessage }) {
  const isUser = message.role === 'user';

  // Super basic markdown parsing for bold and bullet points
  const formatText = (text: string) => {
    let formattedText = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    formattedText = formattedText.replace(/\n- (.*?)(?=\n|$)/g, '<br/>• $1');
    formattedText = formattedText.replace(/\n\n/g, '<br/><br/>');
    formattedText = formattedText.replace(/\n\d\. /g, '<br/>&bull; ');
    return formattedText;
  };

  return (
    <div className={`flex gap-4 ${isUser ? 'flex-row-reverse' : ''} group`}>
      <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center ${isUser ? 'bg-brand-purple text-white' : 'bg-surface border border-brand-purple/30 text-brand-purple shadow-[0_0_15px_rgba(139,92,246,0.15)]'}`}>
        {isUser ? <User className="w-4 h-4" /> : <Bot className="w-5 h-5" />}
      </div>
      
      <div className={`max-w-[85%] flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
        <div className={`px-5 py-3.5 rounded-2xl ${isUser ? 'bg-brand-purple text-white rounded-tr-sm shadow-md' : 'bg-surface border border-border/50 text-text-primary rounded-tl-sm shadow-sm'}`}>
          {message.isStreaming && message.content === '' ? (
            <div className="flex items-center gap-1.5 h-5">
              <span className="w-1.5 h-1.5 bg-brand-purple rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
              <span className="w-1.5 h-1.5 bg-brand-purple rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
              <span className="w-1.5 h-1.5 bg-brand-purple rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
          ) : (
            <div 
              className="text-sm leading-relaxed" 
              dangerouslySetInnerHTML={{ __html: formatText(message.content) }} 
            />
          )}
        </div>
        
        {!isUser && !message.isStreaming && (
          <div className="flex items-center gap-2 mt-2 opacity-0 group-hover:opacity-100 transition-opacity pl-2">
            <button className="p-1.5 text-text-secondary hover:text-brand-purple hover:bg-brand-purple/10 rounded-lg transition-colors">
              <Copy className="w-3.5 h-3.5" />
            </button>
            <button className="p-1.5 text-text-secondary hover:text-brand-purple hover:bg-brand-purple/10 rounded-lg transition-colors">
              <RefreshCw className="w-3.5 h-3.5" />
            </button>
            <div className="w-px h-3 bg-border/50 mx-1" />
            <button className="p-1.5 text-text-secondary hover:text-success hover:bg-success/10 rounded-lg transition-colors">
              <ThumbsUp className="w-3.5 h-3.5" />
            </button>
            <button className="p-1.5 text-text-secondary hover:text-danger hover:bg-danger/10 rounded-lg transition-colors">
              <ThumbsDown className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

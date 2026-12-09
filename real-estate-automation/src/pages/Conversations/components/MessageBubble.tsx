import { type Message } from '../../../mock/conversations/conversations';
import { FileText, Check, CheckCheck } from 'lucide-react';
import { motion } from 'framer-motion';

export function MessageBubble({ msg, showAvatar }: { msg: Message; showAvatar: boolean }) {
  const isMe = msg.isOutbound;
  
  const timeString = new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: 'numeric',
    hour12: true
  }).format(new Date(msg.timestamp));

  if (msg.type === 'System') {
    return (
      <div className="flex justify-center my-6">
        <span className="px-3 py-1 bg-surface-hover border border-border/50 rounded-full text-[11px] font-medium text-text-secondary">
          {msg.content}
        </span>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex w-full mb-4 ${isMe ? 'justify-end' : 'justify-start'}`}
    >
      <div className={`flex gap-3 max-w-[75%] ${isMe ? 'flex-row-reverse' : 'flex-row'}`}>
        {/* Avatar Placeholder / Spacing */}
        <div className="w-8 shrink-0 flex flex-col justify-end">
          {!isMe && showAvatar && msg.senderAvatar && (
            <img src={msg.senderAvatar} alt="Avatar" className="w-8 h-8 rounded-full border border-border/50 shadow-sm" />
          )}
        </div>

        <div className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
          {!isMe && showAvatar && (
            <span className="text-[11px] font-medium text-text-secondary mb-1 ml-1">{msg.senderName}</span>
          )}

          <div className={`
            px-4 py-2.5 rounded-2xl text-[14px] leading-relaxed shadow-sm
            ${isMe 
              ? 'bg-brand-purple text-white rounded-br-sm' 
              : 'bg-surface border border-border/50 text-text-primary rounded-bl-sm'
            }
          `}>
            {msg.type === 'Text' && <p>{msg.content}</p>}
            
            {msg.type === 'Document' && (
              <div className="flex items-center gap-3 bg-black/10 p-2 rounded-lg cursor-pointer hover:bg-black/20 transition-colors">
                <div className={`w-10 h-10 rounded bg-white/20 flex items-center justify-center shrink-0 ${!isMe ? 'text-brand-purple bg-brand-purple/10' : 'text-white'}`}>
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-semibold text-sm truncate max-w-[200px]">{msg.fileName}</p>
                  <p className="text-[10px] opacity-80">{msg.fileSize}</p>
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center gap-1 mt-1 px-1">
            <span className="text-[10px] text-text-secondary">{timeString}</span>
            {isMe && (
              <span className="text-brand-purple">
                {msg.status === 'Read' ? <CheckCheck className="w-3 h-3" /> : <Check className="w-3 h-3 text-text-secondary" />}
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

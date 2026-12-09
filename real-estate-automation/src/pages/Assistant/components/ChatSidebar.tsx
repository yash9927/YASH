import { Search, Pin, MessageSquare, PlusCircle, MoreHorizontal } from 'lucide-react';
import { useAIAssistant } from '../hooks/useAIAssistant';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';

dayjs.extend(relativeTime);

export function ChatSidebar({ hook }: { hook: ReturnType<typeof useAIAssistant> }) {
  
  const pinnedSessions = hook.sessions.filter(s => s.category === 'Pinned');
  const recentSessions = hook.sessions.filter(s => s.category === 'Recent');

  return (
    <div className="w-72 flex-shrink-0 flex flex-col border-r border-border/50 h-full hidden lg:flex bg-surface">
      <div className="p-4 border-b border-border/50">
        <button 
          onClick={() => hook.setActiveSessionId(null)}
          className="w-full flex items-center justify-center gap-2 bg-bg border border-border/50 hover:bg-surface-hover hover:border-brand-purple/30 text-text-primary py-2.5 rounded-xl font-bold transition-all shadow-sm mb-4"
        >
          <PlusCircle className="w-4 h-4 text-brand-purple" /> New Chat
        </button>
        
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
          <input 
            type="text" 
            placeholder="Search conversations..." 
            className="w-full pl-9 pr-4 py-2 bg-bg border border-border/50 rounded-xl text-sm focus:outline-none focus:border-brand-purple/50 text-text-primary placeholder:text-text-secondary/50 font-medium"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-6 custom-scrollbar">
        
        {pinnedSessions.length > 0 && (
          <div>
            <h3 className="text-[10px] font-bold text-text-secondary uppercase tracking-wider mb-2 px-2 flex items-center gap-1">
              <Pin className="w-3 h-3" /> Pinned
            </h3>
            <div className="space-y-1">
              {pinnedSessions.map(session => (
                <button
                  key={session.id}
                  onClick={() => hook.setActiveSessionId(session.id)}
                  className={`w-full text-left px-3 py-2.5 rounded-xl transition-all group relative ${
                    hook.activeSessionId === session.id 
                      ? 'bg-brand-purple/10 text-brand-purple' 
                      : 'text-text-primary hover:bg-surface-hover'
                  }`}
                >
                  <div className="flex items-start gap-2">
                    <MessageSquare className={`w-4 h-4 mt-0.5 shrink-0 ${hook.activeSessionId === session.id ? 'text-brand-purple' : 'text-text-secondary group-hover:text-text-primary'}`} />
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-semibold truncate ${hook.activeSessionId === session.id ? 'text-brand-purple' : 'text-text-primary'}`}>
                        {session.title}
                      </p>
                      <p className="text-[10px] text-text-secondary truncate mt-0.5">
                        {dayjs(session.updatedAt).fromNow()}
                      </p>
                    </div>
                  </div>
                  <MoreHorizontal className="w-4 h-4 text-text-secondary opacity-0 group-hover:opacity-100 absolute right-3 top-3" />
                </button>
              ))}
            </div>
          </div>
        )}

        {recentSessions.length > 0 && (
          <div>
            <h3 className="text-[10px] font-bold text-text-secondary uppercase tracking-wider mb-2 px-2">Recent</h3>
            <div className="space-y-1">
              {recentSessions.map(session => (
                <button
                  key={session.id}
                  onClick={() => hook.setActiveSessionId(session.id)}
                  className={`w-full text-left px-3 py-2.5 rounded-xl transition-all group relative ${
                    hook.activeSessionId === session.id 
                      ? 'bg-brand-purple/10 text-brand-purple' 
                      : 'text-text-primary hover:bg-surface-hover'
                  }`}
                >
                  <div className="flex items-start gap-2">
                    <MessageSquare className={`w-4 h-4 mt-0.5 shrink-0 ${hook.activeSessionId === session.id ? 'text-brand-purple' : 'text-text-secondary group-hover:text-text-primary'}`} />
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-semibold truncate ${hook.activeSessionId === session.id ? 'text-brand-purple' : 'text-text-primary'}`}>
                        {session.title}
                      </p>
                      <p className="text-[10px] text-text-secondary truncate mt-0.5">
                        {dayjs(session.updatedAt).fromNow()}
                      </p>
                    </div>
                  </div>
                  <MoreHorizontal className="w-4 h-4 text-text-secondary opacity-0 group-hover:opacity-100 absolute right-3 top-3" />
                </button>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

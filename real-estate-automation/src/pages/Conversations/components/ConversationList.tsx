import { Search, Filter, ArrowDownAz } from 'lucide-react';
import { ConversationCard } from './ConversationCard';
import { type Conversation } from '../../../mock/conversations/conversations';
import { Button } from '../../../components/ui/button';

interface ConversationListProps {
  conversations: Conversation[];
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  selectedId: string | null;
  onSelect: (id: string) => void;
}

export function ConversationList({ conversations, searchQuery, setSearchQuery, selectedId, onSelect }: ConversationListProps) {
  return (
    <div className="w-80 lg:w-[360px] border-r border-border/50 bg-bg h-full flex flex-col shrink-0">
      
      {/* Header & Search */}
      <div className="p-4 border-b border-border/50 bg-surface/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="relative mb-3">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
          <input 
            type="text" 
            placeholder="Search messages..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-bg border border-border/50 rounded-xl text-sm focus:outline-none focus:border-brand-purple/50 focus:ring-1 focus:ring-brand-purple/50 transition-all text-text-primary placeholder:text-text-secondary"
          />
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="flex-1 text-xs gap-1.5 h-8 rounded-lg border-border/50">
            <Filter className="w-3.5 h-3.5" /> Filter
          </Button>
          <Button variant="outline" size="sm" className="flex-1 text-xs gap-1.5 h-8 rounded-lg border-border/50">
            <ArrowDownAz className="w-3.5 h-3.5" /> Sort
          </Button>
        </div>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto">
        {conversations.length === 0 ? (
          <div className="p-8 text-center text-text-secondary">
            <p className="text-sm">No conversations found.</p>
          </div>
        ) : (
          conversations.map(conv => (
            <ConversationCard 
              key={conv.id}
              conv={conv}
              isActive={selectedId === conv.id}
              onClick={() => onSelect(conv.id)}
            />
          ))
        )}
      </div>

    </div>
  );
}

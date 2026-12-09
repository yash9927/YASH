import { Bot, User } from 'lucide-react';

interface TakeoverToggleProps {
  isAIActive: boolean;
  onToggle: () => void;
}

export function TakeoverToggle({ isAIActive, onToggle }: TakeoverToggleProps) {
  return (
    <button
      onClick={onToggle}
      className={`
        relative flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-300
        ${isAIActive 
          ? 'bg-primary text-bg hover:bg-primary-hover' 
          : 'bg-warning text-text-primary'
        }
      `}
    >
      <div className="flex items-center gap-2">
        {isAIActive ? (
          <>
            <Bot className="w-4 h-4" />
            <span>AI Handling</span>
          </>
        ) : (
          <>
            <User className="w-4 h-4" />
            <span>You're in control</span>
          </>
        )}
      </div>
      <div
        className={`
          w-10 h-6 rounded-full transition-colors duration-300 ml-2
          ${isAIActive ? 'bg-bg/30' : 'bg-surface-hover/20'}
        `}
      >
        <div
          className={`
            w-5 h-5 rounded-full bg-bg transition-transform duration-300 mt-0.5
            ${isAIActive ? 'translate-x-4' : 'translate-x-0.5'}
          `}
        />
      </div>
    </button>
  );
}
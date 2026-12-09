import { Sparkles } from 'lucide-react';
import { aiQuickPrompts } from '../../../mock/assistant/aiPrompts';
import { useAIAssistant } from '../hooks/useAIAssistant';

export function PromptCards({ hook }: { hook: ReturnType<typeof useAIAssistant> }) {
  return (
    <div className="w-full max-w-3xl mx-auto flex flex-col items-center justify-center h-full text-center px-4">
      <div className="w-16 h-16 bg-surface border border-brand-purple/30 text-brand-purple shadow-[0_0_30px_rgba(139,92,246,0.15)] rounded-2xl flex items-center justify-center mb-6">
        <Sparkles className="w-8 h-8" />
      </div>
      <h2 className="text-2xl font-display font-bold text-text-primary mb-2">How can I help you today?</h2>
      <p className="text-sm text-text-secondary mb-10 max-w-lg">
        I can analyze your pipeline, forecast revenue, draft emails, summarize clients, and provide risk alerts. Just ask.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 w-full">
        {aiQuickPrompts.map((prompt, i) => (
          <button
            key={i}
            onClick={() => hook.sendMessage(prompt)}
            className="text-left bg-surface border border-border/50 hover:border-brand-purple/50 hover:bg-brand-purple/5 p-4 rounded-xl text-sm font-medium text-text-primary transition-all shadow-sm group"
          >
            <p className="group-hover:text-brand-purple transition-colors">{prompt}</p>
          </button>
        ))}
      </div>
    </div>
  );
}

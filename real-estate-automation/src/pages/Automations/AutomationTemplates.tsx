import { toast } from 'sonner';

import { PageHeader } from '../../components/layout/PageHeader';
import { ContentContainer } from '../../components/layout/ContentContainer';
import { mockTemplates } from '../../mock/automations/automations';
import { useNavigate } from 'react-router-dom';
import { Zap, Bot, MessageSquare, Target, CheckCircle2, Copy } from 'lucide-react';
import { cn } from '../../lib/utils/utils';

export function AutomationTemplates() {
  const navigate = useNavigate();

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'AI': return <Bot className="w-4 h-4" />;
      case 'Communication': return <MessageSquare className="w-4 h-4" />;
      case 'Sales': return <Target className="w-4 h-4" />;
      default: return <Zap className="w-4 h-4" />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'AI': return 'bg-success/10 text-success border-success/30';
      case 'Communication': return 'bg-primary/10 text-primary border-primary/30';
      case 'Sales': return 'bg-warning/10 text-warning border-warning/30';
      default: return 'bg-surface text-text-secondary border-border';
    }
  };

  return (
    <ContentContainer>
      <PageHeader 
        title="Automation Templates" 
        description="Start with proven workflows and customize them for your CRM."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        {mockTemplates.map(template => (
          <div key={template.id} className="bg-surface border border-border/50 rounded-xl p-6 hover:shadow-md transition-shadow group flex flex-col">
            <div className="flex justify-between items-start mb-4">
              <div className={cn("px-2 py-1 rounded-md text-xs font-bold uppercase tracking-wider border flex items-center gap-1.5", getCategoryColor(template.category))}>
                {getCategoryIcon(template.category)}
                {template.category}
              </div>
              {template.isPopular && (
                <div className="flex items-center gap-1 text-xs font-bold text-success">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Popular
                </div>
              )}
            </div>
            
            <h3 className="font-bold text-lg text-text-primary mb-2 group-hover:text-primary transition-colors">{template.name}</h3>
            <p className="text-sm text-text-secondary mb-6 flex-1">{template.description}</p>
            
            <div className="bg-bg border border-border/50 rounded-lg p-3 mb-6">
              <p className="text-[10px] text-text-secondary uppercase font-bold mb-1">Trigger</p>
              <p className="text-sm font-medium text-text-primary truncate">{template.trigger}</p>
              <div className="h-px bg-border/50 my-2" />
              <p className="text-[10px] text-text-secondary uppercase font-bold mb-1">Actions</p>
              <p className="text-sm font-medium text-text-primary">{template.actionsCount} automated steps</p>
            </div>

            <button 
              onClick={() => { toast(''); navigate('/app/automation/workflows/new'); }}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-bg border border-border text-text-primary text-sm font-bold rounded-lg group-hover:bg-primary group-hover:text-bg group-hover:border-primary transition-colors"
            >
              <Copy className="w-4 h-4" /> Use Template
            </button>
          </div>
        ))}
      </div>
    </ContentContainer>
  );
}

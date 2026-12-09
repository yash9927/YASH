import { LayoutList, LayoutGrid, KanbanSquare, AlignJustify } from "lucide-react";


export type ViewType = 'Table' | 'Grid' | 'Kanban' | 'List';

interface ViewSwitcherProps {
  currentView: ViewType;
  onChange: (view: ViewType) => void;
}

export function ViewSwitcher({ currentView, onChange }: ViewSwitcherProps) {
  const views: { id: ViewType; icon: any; label: string }[] = [
    { id: 'Table', icon: LayoutList, label: 'Table' },
    { id: 'Grid', icon: LayoutGrid, label: 'Grid' },
    { id: 'Kanban', icon: KanbanSquare, label: 'Kanban' },
    { id: 'List', icon: AlignJustify, label: 'List' },
  ];

  return (
    <div className="flex bg-surface border border-border/50 p-1 rounded-xl shadow-sm">
      {views.map(view => (
        <button
          key={view.id}
          onClick={() => onChange(view.id)}
          title={view.label}
          className={`flex items-center justify-center p-2 rounded-lg transition-all ${
            currentView === view.id 
              ? 'bg-bg shadow-sm text-brand-purple' 
              : 'text-text-secondary hover:text-text-primary hover:bg-surface-hover'
          }`}
        >
          <view.icon className="w-4 h-4" />
        </button>
      ))}
    </div>
  );
}


import { useEffect } from "react";
import { Search, Command } from "lucide-react";
import { } from "../../lib/utils/utils";

export function SearchBar({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="flex items-center justify-center md:justify-start gap-3 w-10 md:w-64 px-0 md:px-4 py-2 bg-bg hover:bg-surface-hover border border-border/50 rounded-lg text-text-secondary transition-all duration-200 group focus:outline-none focus-visible:ring-2 focus-visible:ring-primary shadow-[inset_0_2px_4px_rgba(0,0,0,0.02)]"
    >
      <Search className="w-4 h-4 group-hover:text-primary transition-colors" />
      <span className="text-sm flex-1 text-left hidden md:block">Search...</span>
      <div className="hidden md:flex items-center gap-1 opacity-60">
        <kbd className="font-sans text-[10px] px-1.5 py-0.5 rounded-sm bg-surface border border-border flex items-center gap-0.5">
          <Command className="w-3 h-3" />
          K
        </kbd>
      </div>
    </button>
  );
}

// Minimal CommandPalette shell (can be expanded later with cmdf/headless UI)
export function CommandPalette({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        isOpen ? onClose() : onClose(); // In a real implementation this would toggle
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh] px-4 sm:px-6">
      <div 
        className="fixed inset-0 bg-bg/60 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />
      <div className="relative w-full max-w-2xl bg-surface border border-border shadow-[var(--shadow-card)] rounded-xl overflow-hidden animate-scale-fade-in z-50">
        <div className="flex items-center px-4 py-4 border-b border-border/50">
          <Search className="w-5 h-5 text-text-secondary mr-3" />
          <input
            autoFocus
            type="text"
            placeholder="Search leads, properties, and actions..."
            className="flex-1 bg-transparent border-none outline-none text-text-primary placeholder:text-text-secondary text-lg"
          />
          <button onClick={onClose} className="text-xs text-text-secondary px-2 py-1 rounded-md bg-bg border border-border hover:text-text-primary">
            ESC
          </button>
        </div>
        <div className="p-4 h-64 overflow-y-auto flex flex-col items-center justify-center text-text-secondary">
          <p>Search functionality coming soon...</p>
        </div>
      </div>
    </div>
  );
}



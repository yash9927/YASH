
import { Bell, User, Settings, LogOut, ChevronDown, Plus } from "lucide-react";
import { useAuth } from "../../lib/hooks/useAuth";

export function QuickActionButton() {
  return (
    <button className="flex items-center gap-2 px-2 md:px-3 py-2 bg-primary text-bg rounded-lg text-sm font-medium hover:bg-primary-hover hover:scale-105 hover:-translate-y-0.5 transition-all duration-200 shadow-md">
      <Plus className="w-4 h-4" />
      <span className="hidden md:inline">Create</span>
    </button>
  );
}

export function NotificationButton() {
  return (
    <button className="relative p-2 text-text-secondary hover:text-text-primary rounded-full hover:bg-surface-hover transition-colors">
      <Bell className="w-5 h-5" />
      <span className="absolute top-2 right-2.5 w-2 h-2 bg-danger rounded-full border border-surface animate-pulse" />
    </button>
  );
}

export function ProfileDropdown() {
  const { user, signOut } = useAuth();
  // In a real app this would use a headless UI dropdown.
  // For the shell, we'll just make it a visual button.
  return (
    <div className="relative group">
      <button className="flex items-center gap-3 p-1.5 pl-3 pr-2 rounded-full border border-border/50 bg-bg hover:bg-surface-hover transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary">
        <div className="hidden md:flex flex-col items-end">
          <span className="text-sm font-medium text-text-primary leading-none">
            {user?.email?.split('@')[0] || 'User'}
          </span>
          <span className="text-xs text-text-secondary">Pro Plan</span>
        </div>
        <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center">
          <User className="w-4 h-4" />
        </div>
        <ChevronDown className="w-4 h-4 text-text-secondary group-hover:text-text-primary transition-colors" />
      </button>

      {/* Hover Dropdown Simulation */}
      <div className="absolute right-0 top-full mt-2 w-56 bg-surface border border-border rounded-xl shadow-[var(--shadow-card)] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform scale-95 group-hover:scale-100 origin-top-right z-50">
        <div className="p-2 space-y-1">
          <div className="px-3 py-2 border-b border-border/50 mb-1">
            <p className="text-sm font-medium text-text-primary">{user?.email}</p>
            <p className="text-xs text-text-secondary">Workspace Admin</p>
          </div>
          <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-text-secondary hover:text-text-primary hover:bg-surface-hover rounded-md transition-colors">
            <User className="w-4 h-4" /> Profile
          </button>
          <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-text-secondary hover:text-text-primary hover:bg-surface-hover rounded-md transition-colors">
            <Settings className="w-4 h-4" /> Settings
          </button>
          <button 
            onClick={() => signOut()}
            className="w-full flex items-center gap-2 px-3 py-2 text-sm text-danger hover:bg-danger/10 rounded-md transition-colors mt-1 border-t border-border/50"
          >
            <LogOut className="w-4 h-4" /> Sign out
          </button>
        </div>
      </div>
    </div>
  );
}



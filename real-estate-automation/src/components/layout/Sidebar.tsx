import type { ReactNode } from 'react';
import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "../../lib/utils/utils";
import { useSidebar } from "./SidebarContext";
import { motion, AnimatePresence } from "framer-motion";

export function Sidebar({ children }: { children: ReactNode }) {
  const { isExpanded, setExpanded } = useSidebar();

  // Close sidebar on mobile when route changes
  const location = useLocation();
  useEffect(() => {
    if (window.innerWidth < 768) {
      setExpanded(false);
    }
  }, [location.pathname, setExpanded]);

  return (
    <>
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
            onClick={() => setExpanded(false)}
          />
        )}
      </AnimatePresence>

      <motion.aside
        initial={false}
        animate={{ 
          width: isExpanded ? 280 : 88,
        }}
        transition={{ duration: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
        className={cn(
          "fixed md:relative flex flex-col h-[calc(100vh-2rem)] my-4 ml-4 rounded-2xl border border-border/50 bg-surface/95 backdrop-blur-xl z-50 shadow-soft overflow-hidden shrink-0",
          "max-md:left-0 max-md:-ml-4 max-md:h-screen max-md:my-0 max-md:rounded-none transition-transform duration-300",
          !isExpanded && "max-md:-translate-x-full"
        )}
      >
        <div className="flex flex-col h-full overflow-y-auto overflow-x-hidden p-4 scrollbar-hide">
          {children}
        </div>
      </motion.aside>
    </>
  );
}

export function SidebarHeader({ children }: { children: ReactNode }) {
  const { isExpanded } = useSidebar();
  return (
    <div className={cn("flex items-center mb-8", isExpanded ? "justify-start px-2" : "justify-center")}>
      {children}
    </div>
  );
}

export function SidebarSection({ title, children }: { title?: string; children: ReactNode }) {
  const { isExpanded } = useSidebar();
  return (
    <div className="mb-6">
      {title && (
        <h3
          className={cn(
            "text-xs font-semibold text-text-secondary uppercase tracking-wider mb-2 transition-all duration-300",
            isExpanded ? "opacity-100 px-3" : "opacity-0 h-0 overflow-hidden"
          )}
        >
          {title}
        </h3>
      )}
      <div className="space-y-1">{children}</div>
    </div>
  );
}

export interface SidebarItemProps {
  icon: React.ReactNode;
  label: string;
  to: string;
  badge?: React.ReactNode;
  disabled?: boolean;
}

export function SidebarItem({ icon, label, to, badge, disabled }: SidebarItemProps) {
  const { isExpanded } = useSidebar();
  const location = useLocation();
  const isActive = !disabled && location.pathname.startsWith(to) && (to !== '/' || location.pathname === '/');

  const content = (
    <>
      {/* Active Indicator Line */}
      {isActive && (
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-1/2 bg-primary rounded-r-full" />
      )}
      
      <div className={cn("flex items-center justify-center shrink-0", isActive ? "text-primary" : "text-text-secondary group-hover:text-text-primary transition-colors")}>
        {icon}
      </div>

      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            initial={{ width: 0, opacity: 0, marginLeft: 0 }}
            animate={{ width: "auto", opacity: 1, marginLeft: 12 }}
            exit={{ width: 0, opacity: 0, marginLeft: 0 }}
            transition={{ duration: 0.2 }}
            className="flex items-center justify-between whitespace-nowrap overflow-hidden flex-1"
          >
            <span>{label}</span>
            {badge && <div>{badge}</div>}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );

  const className = cn(
    "group flex items-center relative rounded-xl transition-all duration-200",
    isExpanded ? "px-3 py-2.5" : "p-3 justify-center",
    disabled ? "opacity-50 cursor-not-allowed grayscale" : (isActive ? "bg-primary/10 text-primary font-medium" : "text-text-secondary hover:bg-surface-hover hover:text-text-primary")
  );

  if (disabled) {
    return (
      <div className={className} title={!isExpanded ? `${label} (Coming Soon)` : undefined}>
        {content}
      </div>
    );
  }

  return (
    <Link to={to} className={className} title={!isExpanded ? label : undefined}>
      {content}
    </Link>
  );
}

export function SidebarFooter({ children }: { children: ReactNode }) {
  const { isExpanded } = useSidebar();
  return (
    <div className={cn("mt-auto pt-4 border-t border-border/50", isExpanded ? "px-2" : "px-0 flex flex-col items-center")}>
      {children}
    </div>
  );
}



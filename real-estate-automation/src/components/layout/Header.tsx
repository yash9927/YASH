import type { ReactNode } from 'react';
import { cn } from "../../lib/utils/utils";

export function Header({ children, className }: { children?: ReactNode; className?: string }) {
  return (
    <header
      className={cn(
        "sticky top-4 z-30 mx-4 md:mr-4 md:ml-0 flex h-16 shrink-0 items-center justify-between gap-4 rounded-2xl border border-border/50 bg-surface/80 px-6 backdrop-blur-xl shadow-sm transition-all duration-300",
        className
      )}
    >
      {children}
    </header>
  );
}

export function HeaderLeft({ children }: { children?: ReactNode }) {
  return <div className="flex items-center gap-4 flex-1">{children}</div>;
}

export function HeaderRight({ children }: { children?: ReactNode }) {
  return <div className="flex items-center gap-3">{children}</div>;
}



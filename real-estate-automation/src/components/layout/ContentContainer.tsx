import type { ReactNode } from 'react';
import { cn } from "../../lib/utils/utils";

export function ContentContainer({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <main className={cn("w-full h-full flex-1 min-w-0 overflow-auto p-4 md:p-6 lg:p-8", className)}>
      {children}
    </main>
  );
}

export function Section({ 
  children, 
  colSpan = 12, 
  className 
}: { 
  children: ReactNode; 
  colSpan?: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;
  className?: string;
}) {
  return (
    <div className={cn(`col-span-1 md:col-span-${colSpan}`, className)}>
      {children}
    </div>
  );
}



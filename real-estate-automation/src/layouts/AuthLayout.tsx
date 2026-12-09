import type { ReactNode } from 'react';
import { Calendar, Building, Check, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

interface AuthLayoutProps {
  children: ReactNode;
}

export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="fixed inset-0 z-40 flex flex-col lg:flex-row min-h-screen bg-bg overflow-hidden">
      {/* Left Panel: Editorial Story Scene (58%) */}
      <div className="hidden lg:flex w-[58%] relative items-center justify-center overflow-hidden">
        
        {/* Background Typography */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden opacity-5">
          <h1 className="text-[12vw] font-display font-bold leading-none tracking-tighter whitespace-nowrap text-text-primary">
            NEVER MISS
            <br />
            A LEAD
          </h1>
        </div>

        {/* Dynamic Glows */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.15, scale: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="absolute top-1/4 -left-1/4 w-3/4 h-3/4 rounded-full blur-[120px]"
          style={{ backgroundColor: 'var(--color-brand-purple)' }}
        />
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.1, scale: 1 }}
          transition={{ duration: 2, ease: "easeOut", delay: 0.5 }}
          className="absolute -bottom-1/4 -right-1/4 w-3/4 h-3/4 rounded-full blur-[100px]"
          style={{ backgroundColor: 'var(--color-brand-magenta)' }}
        />

        {/* Interactive Scene Sequence */}
        <div className="relative z-10 w-full max-w-2xl h-[500px]">
          
          {/* Element 1: Phone / SMS Mockup */}
          <div 
            className="absolute top-10 left-10 w-64 bg-surface border border-border rounded-2xl shadow-2xl overflow-hidden z-30"
            style={{ animation: 'seq-fade-in-out 8s infinite cubic-bezier(0.4, 0, 0.2, 1)' }}
          >
            <div className="h-10 border-b border-border bg-surface-hover flex items-center px-4">
              <span className="text-xs font-semibold text-text-primary">Text Message</span>
            </div>
            <div className="p-4 space-y-4">
              <div className="bg-bg text-text-primary text-sm rounded-2xl rounded-tl-sm p-3 inline-block max-w-[90%] shadow-sm border border-border/50">
                Hi, is 123 Main St still available for a tour today?
              </div>
              <div className="bg-primary text-bg text-sm rounded-2xl rounded-tr-sm p-3 inline-block shadow-sm">
                <div className="flex gap-1 items-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-bg/80 animate-bounce delay-75" />
                  <div className="w-1.5 h-1.5 rounded-full bg-bg/80 animate-bounce delay-150" />
                  <div className="w-1.5 h-1.5 rounded-full bg-bg/80 animate-bounce delay-300" />
                </div>
              </div>
            </div>
          </div>

          {/* Connection Path SVG */}
          <svg 
            className="absolute top-[180px] left-[220px] w-48 h-32 z-20 pointer-events-none"
            style={{ animation: 'seq-fade-in-out 8s infinite cubic-bezier(0.4, 0, 0.2, 1)' }}
          >
            <path 
              d="M 10 10 Q 100 10, 150 60 T 180 120" 
              fill="none" 
              stroke="var(--color-primary)" 
              strokeWidth="2"
              strokeDasharray="4 6"
              strokeLinecap="round"
              className="opacity-50"
              style={{ animation: 'dash-flow 1s linear infinite' }}
            />
          </svg>

          {/* Element 2: Calendar Action */}
          <div 
            className="absolute top-48 right-24 w-56 bg-surface border border-border rounded-xl shadow-2xl p-4 z-40"
            style={{ animation: 'seq-fade-in-out 8s infinite cubic-bezier(0.4, 0, 0.2, 1) 0.5s' }}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 text-text-primary">
                <Calendar className="w-4 h-4 text-primary" />
                <span className="font-semibold text-sm">Showing Booked</span>
              </div>
              <div className="w-6 h-6 rounded-full bg-success/20 flex items-center justify-center text-success">
                <Check className="w-3 h-3" strokeWidth={3} />
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="text-text-secondary">Time</span>
                <span className="font-medium text-text-primary">Today, 2:00 PM</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-text-secondary">Agent</span>
                <span className="font-medium text-text-primary">AI Assistant</span>
              </div>
            </div>
          </div>

          {/* Element 3: Property Thumbnail Overlay (Blurred/Depth) */}
          <div 
            className="absolute bottom-10 left-32 w-48 bg-surface/80 backdrop-blur-md border border-border rounded-xl shadow-lg p-3 z-20"
            style={{ animation: 'seq-fade-in-out 8s infinite cubic-bezier(0.4, 0, 0.2, 1) 0.2s', filter: 'blur(1px)' }}
          >
            <div className="w-full h-24 bg-bg rounded-lg mb-3 flex items-center justify-center border border-border/50">
               <Building className="w-6 h-6 text-text-secondary/50" />
            </div>
            <div className="h-3 w-3/4 bg-text-secondary/20 rounded-full mb-2" />
            <div className="h-2 w-1/2 bg-text-secondary/10 rounded-full" />
          </div>

        </div>
      </div>

      {/* Mobile Top Banner (Hidden on Desktop) */}
      <div className="lg:hidden w-full h-16 border-b border-border bg-surface flex items-center justify-center">
         <div className="flex items-center gap-2 text-text-primary">
           <Zap className="w-5 h-5 text-primary" />
           <span className="font-display font-semibold text-lg tracking-tight">Real Estate Automation</span>
         </div>
      </div>

      {/* Right Panel: Form Surface (42%) */}
      <div className="w-full lg:w-[42%] flex flex-col bg-surface border-l border-border/50 z-50 shadow-card min-h-screen relative overflow-hidden">
        {/* Subtle top gradient accent on form side */}
        <div className="absolute top-0 left-0 right-0 h-1 gradient-bg opacity-70" />
        <div className="flex-1 flex items-center justify-center p-6 sm:p-10 lg:p-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.2 }}
            className="w-full max-w-sm"
          >
            {children}
          </motion.div>
        </div>
      </div>
    </div>
  );
}

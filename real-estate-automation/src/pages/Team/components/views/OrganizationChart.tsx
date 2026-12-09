import { mockOrganizationTree, type OrgNode } from '../../../../mock/team/organization';
import { ChevronDown, MoreHorizontal } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

function OrgCard({ node }: { node: OrgNode }) {
  const [isExpanded, setIsExpanded] = useState(true);
  const hasChildren = node.children && node.children.length > 0;

  return (
    <div className="flex flex-col items-center">
      
      {/* Node Card */}
      <motion.div 
        layout
        className="bg-surface border border-border/50 rounded-2xl p-4 shadow-sm min-w-[220px] flex items-center gap-3 relative z-10 group"
      >
        <img src={node.avatar} alt={node.name} className="w-12 h-12 rounded-xl object-cover shadow-sm" />
        <div className="flex-1">
          <p className="text-sm font-bold text-text-primary">{node.name}</p>
          <p className="text-[10px] text-text-secondary uppercase tracking-wider mt-0.5">{node.designation}</p>
        </div>
        <button className="p-1 text-text-secondary hover:text-brand-purple opacity-0 group-hover:opacity-100 transition-opacity">
          <MoreHorizontal className="w-4 h-4" />
        </button>
        
        {hasChildren && (
          <button 
            onClick={() => setIsExpanded(!isExpanded)}
            className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-6 h-6 bg-surface border border-border/50 rounded-full flex items-center justify-center text-text-secondary hover:text-brand-purple hover:border-brand-purple/50 shadow-sm transition-all z-20"
          >
            <ChevronDown className={`w-3 h-3 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} />
          </button>
        )}
      </motion.div>

      {/* Children Tree */}
      <AnimatePresence>
        {hasChildren && isExpanded && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="relative flex justify-center pt-8 mt-[-1px] overflow-hidden"
          >
            {/* Top vertical line */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-8 bg-border/50" />
            
            {/* Horizontal line connecting children */}
            {node.children!.length > 1 && (
              <div className="absolute top-8 left-[calc(25%)] right-[calc(25%)] h-px bg-border/50" />
            )}

            <div className="flex gap-8">
              {node.children!.map((child, idx) => (
                <div key={idx} className="relative pt-8 flex flex-col items-center">
                  {/* Vertical line to child */}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-8 bg-border/50" />
                  <OrgCard node={child} />
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

export function OrganizationChart() {
  return (
    <div className="flex-1 bg-bg border border-border/50 rounded-2xl shadow-inner overflow-auto p-12 flex items-start justify-center custom-scrollbar">
      <div className="min-w-max pb-32">
        <OrgCard node={mockOrganizationTree} />
      </div>
    </div>
  );
}

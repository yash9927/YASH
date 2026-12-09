import { useDocuments } from './hooks/useDocuments';
import { DocumentHeader } from './components/DocumentHeader';
import { DocumentKPIs } from './components/DocumentKPIs';
import { FolderSidebar } from './components/FolderSidebar';
import { DocumentTable } from './components/DocumentTable';
import { DocumentGrid } from './components/DocumentGrid';
import { DocumentDrawer } from './components/DocumentDrawer';
import { motion, AnimatePresence } from 'framer-motion';

export function Documents() {
  const hook = useDocuments();

  return (
    <div className="h-full flex flex-col px-4 py-6 md:px-8 xl:px-12 bg-bg max-w-[1920px] mx-auto w-full relative overflow-hidden">
      <DocumentHeader hook={hook} />
      <DocumentKPIs />
      
      <div className="flex-1 flex gap-6 overflow-hidden">
        <FolderSidebar hook={hook} />
        
        <div className="flex-1 relative overflow-hidden">
          <AnimatePresence mode="wait">
            {hook.view === 'table' && (
              <motion.div
                key="table"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="h-full"
              >
                <DocumentTable hook={hook} />
              </motion.div>
            )}
            {hook.view === 'grid' && (
              <motion.div
                key="grid"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="h-full"
              >
                <DocumentGrid hook={hook} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <DocumentDrawer docId={hook.selectedDocId} onClose={() => hook.setSelectedDocId(null)} />
    </div>
  );
}

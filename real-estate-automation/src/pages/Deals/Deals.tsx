import { useDeals } from './hooks/useDeals';
import { DealHeader } from './components/DealHeader';
import { RevenueCards } from './components/RevenueCards';
import { RevenueCharts } from './components/RevenueCharts';
import { DealsKanban } from './components/DealsKanban';
import { DealsTable } from './components/DealsTable';
import { DealDrawer } from './components/DealDrawer';
import { FloatingWidgets } from './components/FloatingWidgets';
import { motion, AnimatePresence } from 'framer-motion';

export function Deals() {
  const hook = useDeals();

  return (
    <div className="h-full flex flex-col px-4 py-6 md:px-8 xl:px-12 bg-bg max-w-[1920px] mx-auto w-full relative overflow-y-auto">
      <DealHeader hook={hook} />
      <RevenueCards />
      <RevenueCharts />
      
      <div className="flex-1 relative">
        <AnimatePresence mode="wait">
          {hook.view === 'kanban' && (
            <motion.div
              key="kanban"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <DealsKanban hook={hook} />
            </motion.div>
          )}
          {hook.view === 'table' && (
            <motion.div
              key="table"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <DealsTable hook={hook} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <FloatingWidgets />
      <DealDrawer dealId={hook.selectedDealId} onClose={() => hook.setSelectedDealId(null)} />
    </div>
  );
}

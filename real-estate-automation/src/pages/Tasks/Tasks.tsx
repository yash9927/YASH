import { useTasks } from './hooks/useTasks';
import { TaskSidebar } from './components/TaskSidebar';
import { TaskToolbar } from './components/TaskToolbar';
import { TaskKPIs } from './components/TaskKPIs';
import { TaskTable } from './components/TaskTable';
import { TaskKanban } from './components/TaskKanban';
import { TaskDrawer } from './components/TaskDrawer';
import { TaskModal } from './components/TaskModal';
import { motion, AnimatePresence } from 'framer-motion';

export function Tasks() {
  const hook = useTasks();

  return (
    <div className="h-full flex flex-col px-4 py-6 md:px-8 xl:px-12 bg-bg max-w-[1920px] mx-auto w-full relative">
      <TaskToolbar hook={hook} />
      <TaskKPIs hook={hook} />
      
      <div className="flex-1 flex gap-6 overflow-hidden min-h-0">
        <TaskSidebar hook={hook} />
        
        <div className="flex-1 overflow-hidden min-w-0 relative">
          <AnimatePresence mode="wait">
            {hook.view === 'table' ? (
              <motion.div
                key="table"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="h-full"
              >
                <TaskTable hook={hook} />
              </motion.div>
            ) : (
              <motion.div
                key="kanban"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="h-full"
              >
                <TaskKanban hook={hook} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <TaskDrawer 
        task={hook.selectedTask} 
        activities={hook.activities}
        isOpen={!!hook.selectedTask} 
        onClose={() => hook.setSelectedTask(null)} 
      />
      
      <TaskModal 
        isOpen={hook.isModalOpen} 
        onClose={() => hook.setIsModalOpen(false)} 
      />
    </div>
  );
}

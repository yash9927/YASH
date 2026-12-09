import { useProperties } from './hooks/useProperties';
import { PropertyHeader } from './components/PropertyHeader';
import { PropertyStats } from './components/PropertyStats';
import { PropertyGrid } from './components/PropertyGrid';
import { PropertyTable } from './components/PropertyTable';
import { motion, AnimatePresence } from 'framer-motion';

export function Properties() {
  const hook = useProperties();

  return (
    <div className="h-full flex flex-col px-4 py-6 md:px-8 xl:px-12 bg-bg max-w-[1920px] mx-auto w-full relative overflow-y-auto">
      <PropertyHeader hook={hook} />
      <PropertyStats hook={hook} />
      
      <div className="flex-1 relative min-h-[500px]">
        <AnimatePresence mode="wait">
          {hook.view === 'grid' && (
            <motion.div
              key="grid"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <PropertyGrid hook={hook} />
            </motion.div>
          )}
          {hook.view === 'table' && (
            <motion.div
              key="table"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="h-full pb-8"
            >
              <PropertyTable hook={hook} />
            </motion.div>
          )}
          {hook.view === 'map' && (
            <motion.div
              key="map"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="h-[600px] w-full bg-surface border border-border/50 rounded-[24px] flex items-center justify-center text-text-secondary shadow-sm"
            >
              <div className="text-center">
                <div className="w-16 h-16 bg-brand-purple/10 text-brand-purple rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" x2="9" y1="3" y2="18"/><line x1="15" x2="15" y1="6" y2="21"/></svg>
                </div>
                <h3 className="text-lg font-bold text-text-primary mb-2">Interactive Map View</h3>
                <p className="max-w-xs mx-auto">Mapbox / Google Maps integration goes here. Connected to backend geocoding service.</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

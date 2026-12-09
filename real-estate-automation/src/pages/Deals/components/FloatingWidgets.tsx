import { Clock, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

export function FloatingWidgets() {
  return (
    <div className="fixed bottom-6 right-6 hidden xl:flex flex-col gap-4 z-40">
      
      {/* Today's Closings */}
      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-surface/90 backdrop-blur-md border border-border/50 rounded-2xl p-4 shadow-xl w-64"
      >
        <div className="flex items-center gap-2 mb-3">
          <Clock className="w-4 h-4 text-brand-purple" />
          <h4 className="text-xs font-bold text-text-primary uppercase tracking-wider">Today's Closings</h4>
        </div>
        <div className="space-y-3">
          <div className="flex justify-between items-center bg-bg rounded-lg p-2 border border-border/50">
            <div>
              <p className="text-xs font-bold text-text-primary">Highland Estate</p>
              <p className="text-[10px] text-text-secondary">2:00 PM</p>
            </div>
            <span className="text-xs font-bold text-success">$5.4M</span>
          </div>
        </div>
      </motion.div>

      {/* Upward Trend */}
      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.7 }}
        className="bg-brand-purple text-white rounded-2xl p-4 shadow-xl w-64 border border-white/10"
      >
        <div className="flex items-center gap-2 mb-2">
          <TrendingUp className="w-4 h-4" />
          <h4 className="text-xs font-bold uppercase tracking-wider">Revenue Spike</h4>
        </div>
        <p className="text-sm font-medium text-white/90">
          Pipeline value increased by 15% this week!
        </p>
      </motion.div>

    </div>
  );
}

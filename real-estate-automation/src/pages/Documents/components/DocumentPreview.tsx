import { X, ZoomIn, ZoomOut, Maximize2, Download, Printer, FileText, Image as ImageIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { type DocumentFile } from '../../../mock/documents/documents';

export function DocumentPreview({ document, isOpen, onClose }: { document: DocumentFile | null; isOpen: boolean; onClose: () => void }) {
  if (!isOpen || !document) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[200] flex items-center justify-center">
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          exit={{ opacity: 0 }} 
          className="absolute inset-0 bg-black/90 backdrop-blur-md" 
          onClick={onClose} 
        />
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }} 
          animate={{ opacity: 1, scale: 1 }} 
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative w-full max-w-6xl h-[90vh] flex flex-col pointer-events-none"
        >
          {/* Top Toolbar */}
          <div className="flex items-center justify-between p-4 pointer-events-auto">
            <div className="flex items-center gap-4 text-white">
              {document.type === 'Image' ? <ImageIcon className="w-6 h-6" /> : <FileText className="w-6 h-6" />}
              <div>
                <h3 className="font-bold text-lg">{document.name}</h3>
                <p className="text-xs text-white/50 uppercase tracking-wider">{document.type}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2 bg-white/10 rounded-xl p-1 backdrop-blur-md border border-white/10">
              <button className="p-2 hover:bg-white/10 rounded-lg text-white transition-colors"><ZoomOut className="w-5 h-5" /></button>
              <span className="text-white text-sm font-bold px-2">100%</span>
              <button className="p-2 hover:bg-white/10 rounded-lg text-white transition-colors"><ZoomIn className="w-5 h-5" /></button>
              <div className="w-px h-6 bg-white/20 mx-1" />
              <button className="p-2 hover:bg-white/10 rounded-lg text-white transition-colors"><Maximize2 className="w-5 h-5" /></button>
            </div>

            <div className="flex items-center gap-3">
              <button className="p-2 hover:bg-white/10 rounded-xl text-white transition-colors"><Printer className="w-5 h-5" /></button>
              <button className="p-2 hover:bg-white/10 rounded-xl text-white transition-colors"><Download className="w-5 h-5" /></button>
              <button onClick={onClose} className="p-2 hover:bg-red-500/20 hover:text-red-500 rounded-xl text-white transition-colors ml-4"><X className="w-6 h-6" /></button>
            </div>
          </div>

          {/* Preview Area Placeholder */}
          <div className="flex-1 m-4 rounded-[24px] bg-white overflow-hidden pointer-events-auto flex items-center justify-center shadow-2xl relative">
            {document.type === 'Image' && document.thumbnailUrl ? (
              <img src={document.thumbnailUrl} alt={document.name} className="max-w-full max-h-full object-contain" />
            ) : (
              <div className="text-center p-12">
                <FileText className="w-24 h-24 text-gray-300 mx-auto mb-6" />
                <h2 className="text-2xl font-bold text-gray-700 mb-2">PDF Document Preview</h2>
                <p className="text-gray-500">React PDF Viewer would render the actual contents of {document.name} here.</p>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

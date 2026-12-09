import { useState } from 'react';
import { type PropertyImage } from '../../../mock/properties/propertyRelations';
import { Maximize2, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

export function PropertyGallery({ images }: { images: PropertyImage[] }) {
  const [fullscreenIndex, setFullscreenIndex] = useState<number | null>(null);

  if (images.length === 0) return null;

  const cover = images.find(img => img.isCover) || images[0];
  const others = images.filter(img => img.id !== cover.id).slice(0, 4);
  const hasMore = images.length > 5;

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (fullscreenIndex !== null) {
      setFullscreenIndex(fullscreenIndex === images.length - 1 ? 0 : fullscreenIndex + 1);
    }
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (fullscreenIndex !== null) {
      setFullscreenIndex(fullscreenIndex === 0 ? images.length - 1 : fullscreenIndex - 1);
    }
  };

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 h-[300px] md:h-[500px]">
        {/* Cover Image */}
        <div 
          className="md:col-span-2 lg:col-span-3 rounded-[24px] overflow-hidden relative group cursor-pointer border border-border/50 shadow-sm"
          onClick={() => setFullscreenIndex(images.findIndex(i => i.id === cover.id))}
        >
          <img src={cover.url} alt={cover.alt} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
            <Maximize2 className="w-10 h-10 text-white opacity-0 group-hover:opacity-100 transition-opacity drop-shadow-md" />
          </div>
        </div>
        
        {/* Side Thumbnails */}
        <div className="hidden md:flex flex-col gap-4">
          {others.map((img, i) => {
            const isLast = i === 3 && hasMore;
            return (
              <div 
                key={img.id} 
                className="flex-1 rounded-2xl overflow-hidden relative group cursor-pointer border border-border/50 shadow-sm"
                onClick={() => setFullscreenIndex(images.findIndex(v => v.id === img.id))}
              >
                <img src={img.url} alt={img.alt} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                {isLast && (
                  <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px] flex flex-col items-center justify-center text-white">
                    <span className="text-2xl font-bold">+{images.length - 5}</span>
                    <span className="text-xs font-medium uppercase tracking-wider">More Photos</span>
                  </div>
                )}
                {!isLast && (
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {fullscreenIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center"
            onClick={() => setFullscreenIndex(null)}
          >
            <button className="absolute top-6 right-6 w-12 h-12 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors">
              <X className="w-6 h-6" />
            </button>

            <button 
              className="absolute left-6 top-1/2 -translate-y-1/2 w-14 h-14 flex items-center justify-center rounded-full bg-black/50 hover:bg-black/80 text-white border border-white/10 transition-colors"
              onClick={handlePrev}
            >
              <ChevronLeft className="w-8 h-8" />
            </button>

            <img 
              src={images[fullscreenIndex].url} 
              alt={images[fullscreenIndex].alt} 
              className="max-w-[90vw] max-h-[85vh] object-contain rounded-lg shadow-2xl"
              onClick={e => e.stopPropagation()}
            />

            <button 
              className="absolute right-6 top-1/2 -translate-y-1/2 w-14 h-14 flex items-center justify-center rounded-full bg-black/50 hover:bg-black/80 text-white border border-white/10 transition-colors"
              onClick={handleNext}
            >
              <ChevronRight className="w-8 h-8" />
            </button>

            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 px-6 py-2 rounded-full bg-black/50 backdrop-blur-sm text-white font-medium text-sm border border-white/10">
              {fullscreenIndex + 1} / {images.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

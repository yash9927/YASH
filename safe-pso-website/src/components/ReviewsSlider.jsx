import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote, CheckCircle, ExternalLink } from 'lucide-react';
import { reviews, reviewsConfig } from '../data/reviews';

export default function ReviewsSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [autoplay, setAutoplay] = useState(true);

  // Group cards for desktop (2 per view) or mobile (1 per view)
  const total = reviews.length;

  useEffect(() => {
    if (!autoplay) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % total);
    }, 6000);
    return () => clearInterval(interval);
  }, [autoplay, total]);

  const handlePrev = () => {
    setAutoplay(false);
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setAutoplay(false);
    setCurrentIndex((prev) => (prev + 1) % total);
  };

  const currentReview = reviews[currentIndex];

  return (
    <div className="relative max-w-4xl mx-auto">
      {/* Top summary card */}
      <div className="bg-white rounded-2xl border border-[#E4E7EC] shadow-sm p-6 sm:p-8 mb-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4 text-center sm:text-left">
          <div className="w-16 h-16 rounded-2xl bg-[#FBF6EA] border border-[#B8893A]/30 flex flex-col items-center justify-center shrink-0">
            <span className="text-2xl font-black text-[#0E1626] font-serif leading-none">5.0</span>
            <div className="flex text-[#B8893A] mt-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-2.5 h-2.5 fill-[#B8893A]" />
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-serif font-bold text-lg text-[#0E1626]">
              Google Customer Satisfaction Rating
            </h4>
            <p className="text-sm text-slate-500">
              Based on {reviewsConfig.totalReviews}+ authentic client testimonials across Delhi NCR
            </p>
          </div>
        </div>

        <a
          href={reviewsConfig.googleReviewUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 px-4 py-2.5 rounded-xl border border-[#B8893A] text-[#9C7229] hover:bg-[#B8893A] hover:text-white font-bold text-xs sm:text-sm transition-all flex items-center gap-2 shadow-xs"
        >
          <span>Write a Review</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Main Review Card with Smooth Animation */}
      <div className="relative min-h-[260px] bg-white rounded-2xl border border-[#E4E7EC] shadow-md p-7 sm:p-10 flex flex-col justify-between overflow-hidden">
        {/* Subtle decorative quote */}
        <Quote className="absolute top-6 right-6 w-16 h-16 text-[#B8893A]/10 pointer-events-none" />

        <AnimatePresence mode="wait">
          <motion.div
            key={currentReview.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4 }}
            className="relative z-10"
          >
            {/* Rating Stars & Date */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-1">
                {[...Array(currentReview.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#B8893A] text-[#B8893A]" />
                ))}
              </div>
              <span className="text-xs text-slate-400 font-medium">{currentReview.date}</span>
            </div>

            {/* Testimonial Quote */}
            <p className="text-base sm:text-lg text-[#1C2535] leading-relaxed italic mb-6">
              "{currentReview.comment}"
            </p>

            {/* Author info */}
            <div className="flex items-center justify-between pt-4 border-t border-[#E4E7EC]">
              <div>
                <h5 className="font-serif font-bold text-base text-[#0E1626] flex items-center gap-1.5">
                  {currentReview.name}
                  {currentReview.verified && (
                    <CheckCircle className="w-4 h-4 text-emerald-600 inline" title="Verified Customer" />
                  )}
                </h5>
                <p className="text-xs text-[#9C7229] font-medium">
                  {currentReview.service} • {currentReview.location}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs bg-slate-100 text-slate-600 px-2.5 py-1 rounded-md font-medium">
                  Google Verified
                </span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Slider Controls */}
      <div className="flex items-center justify-between mt-6 px-2">
        <div className="flex items-center gap-2">
          {reviews.map((_, idx) => (
            <button
              key={idx}
              onClick={() => {
                setAutoplay(false);
                setCurrentIndex(idx);
              }}
              className={`h-2 rounded-full transition-all ${
                currentIndex === idx ? 'w-8 bg-[#B8893A]' : 'w-2 bg-slate-200 hover:bg-slate-300'
              }`}
              aria-label={`Go to review ${idx + 1}`}
            />
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handlePrev}
            className="p-2.5 rounded-xl border border-[#E4E7EC] hover:border-[#B8893A] hover:bg-[#FBF6EA] text-slate-700 hover:text-[#9C7229] transition-colors"
            aria-label="Previous review"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={handleNext}
            className="p-2.5 rounded-xl border border-[#E4E7EC] hover:border-[#B8893A] hover:bg-[#FBF6EA] text-slate-700 hover:text-[#9C7229] transition-colors"
            aria-label="Next review"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}

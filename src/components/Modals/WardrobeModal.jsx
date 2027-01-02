import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import wardrobe1 from '../../assets/wardrobe/page-1.jpg.webp';
import wardrobe2 from '../../assets/wardrobe/page-2.jpg.webp';
import wardrobe3 from '../../assets/wardrobe/page-3.jpg.webp';
import wardrobe4 from '../../assets/wardrobe/page-4.jpg.webp';
import wardrobe5 from '../../assets/wardrobe/page-5.jpg.webp';

const wardrobeSlides = [
  { id: 1, src: wardrobe1, alt: 'Wardrobe Planner - Page 1' },
  { id: 2, src: wardrobe2, alt: 'Wardrobe Planner - Page 2' },
  { id: 3, src: wardrobe3, alt: 'Wardrobe Planner - Page 3' },
  { id: 4, src: wardrobe4, alt: 'Wardrobe Planner - Page 4' },
  { id: 5, src: wardrobe5, alt: 'Wardrobe Planner - Page 5' },
];

export default function WardrobeModal({ isOpen, onClose }) {
  const [activePage, setActivePage] = useState(0);
  const scrollRef = useRef(null);
  const isAnimatingRef = useRef(false);
  const lockTimerRef = useRef(null);

  // Reset scroll to top when opened
  useEffect(() => {
    if (!isOpen) return;
    setActivePage(0);
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        scrollToPage(activePage + 1);
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        scrollToPage(activePage - 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      if (lockTimerRef.current) clearTimeout(lockTimerRef.current);
    };
  }, [isOpen]);

  const scrollToPage = (index) => {
    const container = scrollRef.current;
    if (!container) return;
    const sections = container.firstElementChild
      ? Array.from(container.firstElementChild.children)
      : [];
    if (!sections.length) return;

    const clamped = Math.max(0, Math.min(sections.length - 1, index));
    setActivePage(clamped);
    isAnimatingRef.current = true;
    if (lockTimerRef.current) clearTimeout(lockTimerRef.current);

    const maxScrollTop = Math.max(0, container.scrollHeight - container.clientHeight);
    const targetTop = Math.min(sections[clamped].offsetTop, maxScrollTop);
    container.scrollTo({ top: targetTop, behavior: 'smooth' });

    lockTimerRef.current = setTimeout(() => {
      isAnimatingRef.current = false;
    }, 650);
  };

  // Fixed page-by-page vertical scroll inside the modal
  useEffect(() => {
    const container = scrollRef.current;
    if (!isOpen || !container) return;

    let currentIdx = 0;

    const syncPage = (nextIdx) => {
      const clamped = Math.max(0, Math.min(wardrobeSlides.length - 1, nextIdx));
      currentIdx = clamped;
      scrollToPage(clamped);
    };

    const handleWheel = (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (isAnimatingRef.current || Math.abs(e.deltaY) < 4) return;
      syncPage(currentIdx + (e.deltaY > 0 ? 1 : -1));
    };

    let touchStartY = 0;
    const handleTouchStart = (e) => {
      if (e.touches.length === 1) touchStartY = e.touches[0].clientY;
    };
    const handleTouchMove = (e) => {
      if (e.touches.length !== 1) return;
      if (Math.abs(touchStartY - e.touches[0].clientY) > 6) {
        e.preventDefault();
        e.stopPropagation();
      }
    };
    const handleTouchEnd = (e) => {
      if (isAnimatingRef.current || !e.changedTouches.length) return;
      const deltaY = touchStartY - e.changedTouches[0].clientY;
      if (Math.abs(deltaY) < 28) return;
      syncPage(currentIdx + (deltaY > 0 ? 1 : -1));
    };

    container.addEventListener('wheel', handleWheel, { passive: false });
    container.addEventListener('touchstart', handleTouchStart, { passive: true });
    container.addEventListener('touchmove', handleTouchMove, { passive: false });
    container.addEventListener('touchend', handleTouchEnd, { passive: true });

    return () => {
      container.removeEventListener('wheel', handleWheel);
      container.removeEventListener('touchstart', handleTouchStart);
      container.removeEventListener('touchmove', handleTouchMove);
      container.removeEventListener('touchend', handleTouchEnd);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const modalContent = (
    <AnimatePresence>
      <motion.div
        key="wardrobe-scroll-modal"
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.98 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 z-50 w-full h-full bg-[#f4ece1] overflow-hidden select-none pointer-events-auto"
      >
        {/* Vertical Scrollable Stack of Wardrobe Pages */}
        <div
          ref={scrollRef}
          className="inner-app-scroll w-full h-full bg-[#f4ece1]"
        >
          <div className="w-full flex flex-col bg-[#f4ece1]">
            {wardrobeSlides.map((slide) => (
              <section
                key={slide.id}
                className="relative w-full aspect-[3000/5400] overflow-hidden bg-[#f4ece1]"
              >
                <img
                  src={slide.src}
                  alt={slide.alt}
                  className="w-full h-full object-fill pointer-events-none select-none"
                  loading="eager"
                  decoding="async"
                />
              </section>
            ))}
          </div>
        </div>

        {/* Top-Right Close 'X' Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
          className="absolute top-4 right-4 z-40 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/45 hover:bg-black/70 active:scale-90 text-white backdrop-blur-md flex items-center justify-center shadow-lg border border-white/25 transition-all cursor-pointer pointer-events-auto"
          aria-label="Close"
          title="Close"
        >
          <X className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.2]" />
        </button>

        {/* Bottom Dot Indicators */}
        <div
          className="absolute inset-x-0 flex justify-center items-center z-40 pointer-events-none"
          style={{ bottom: 'max(10px, env(safe-area-inset-bottom, 10px))' }}
        >
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/35 backdrop-blur-md border border-white/20 shadow-sm pointer-events-auto">
            {wardrobeSlides.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => scrollToPage(idx)}
                className={`transition-all duration-300 rounded-full cursor-pointer ${
                  idx === activePage
                    ? 'w-4 h-1.5 bg-[#c5a059]'
                    : 'w-1.5 h-1.5 bg-white/50 hover:bg-white/80'
                }`}
                aria-label={`Go to wardrobe page ${idx + 1}`}
                title={`Page ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );

  const modalRoot = typeof document !== 'undefined' ? document.getElementById('modal-root') : null;
  if (modalRoot) {
    return createPortal(modalContent, modalRoot);
  }
  return modalContent;
}

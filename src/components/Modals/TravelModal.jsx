import React from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin } from 'lucide-react';

export default function TravelModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const modalContent = (
    <AnimatePresence>
      <div
        className="absolute inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm pointer-events-auto"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 18 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-[330px] sm:max-w-[360px] rounded-2xl p-4 sm:p-5 shadow-2xl border border-[#9a7b3e]/45 bg-[#fbf8f2] text-center overflow-hidden"
        >
          <button
            type="button"
            onClick={onClose}
            className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-black/10 flex items-center justify-center text-[#2d3319] hover:bg-black/20 transition-colors text-xs cursor-pointer"
            aria-label="Close modal"
          >
            ✕
          </button>

          <span className="font-cormorant-infant text-[10px] uppercase tracking-[0.22em] text-[#8b6f38] font-bold block mb-0.5">
            Travel &amp; Hospitality Guide
          </span>
          <h3 className="font-cormorant-infant text-xl sm:text-[22px] font-bold text-[#2d3319] leading-tight">
            Hyatt Regency Jaipur Mansarovar
          </h3>
          <p className="font-cormorant-infant text-[11px] uppercase tracking-[0.14em] text-[#8b6f38] font-semibold mt-0.5">
            28th February – 2nd March 2027
          </p>
          <p className="font-cormorant-infant italic text-[12px] text-[#8b6f38] mt-0.5 mb-3">
            We look forward to welcoming you to the Pink City!
          </p>

          <div className="space-y-2.5 text-left font-cormorant-infant bg-white/85 p-3 sm:p-3.5 rounded-xl border border-[#9a7b3e]/25 shadow-sm">
            {/* By Air */}
            <div>
              <span className="font-bold text-[#8b6f38] block uppercase tracking-wider text-[10px] mb-0.5">
                ✈️ By Air (Flight)
              </span>
              <p className="text-[#2d3319]/90 leading-snug text-[11.5px] sm:text-[12px]">
                The nearest airport is Jaipur International Airport (JAI), approximately 15–20 minutes from the property by road.
              </p>
            </div>

            {/* By Rail */}
            <div className="border-t border-[#9a7b3e]/15 pt-2">
              <span className="font-bold text-[#8b6f38] block uppercase tracking-wider text-[10px] mb-0.5">
                🚆 By Rail (Train)
              </span>
              <p className="text-[#2d3319]/90 leading-snug text-[11.5px] sm:text-[12px]">
                Jaipur Junction Railway Station (JP) is approximately 25–30 minutes from the property by road.
              </p>
            </div>

            {/* By Road */}
            <div className="border-t border-[#9a7b3e]/15 pt-2">
              <span className="font-bold text-[#8b6f38] block uppercase tracking-wider text-[10px] mb-0.5">
                🚗 By Road (Car)
              </span>
              <p className="text-[#2d3319]/90 leading-snug text-[11.5px] sm:text-[12px]">
                Jaipur is well connected by national highways. The property is easily accessible by private car or taxi.
              </p>
            </div>

            {/* Location */}
            <div className="border-t border-[#9a7b3e]/15 pt-2">
              <span className="font-bold text-[#8b6f38] block uppercase tracking-wider text-[10px] mb-0.5">
                📍 Location
              </span>
              <p className="text-[#2d3319] font-semibold leading-snug text-[11.5px] sm:text-[12px]">
                Hyatt Regency Jaipur Mansarovar
              </p>
              <p className="text-[#2d3319]/85 leading-snug mb-2 text-[11px] sm:text-[11.5px]">
                ISKCON Road, Mansarovar, Jaipur, Rajasthan – 302020.
              </p>
              <a
                href="https://maps.google.com/?q=Hyatt+Regency+Jaipur+Mansarovar+ISKCON+Road+Jaipur+302020"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 w-full py-1.5 px-3 rounded-full bg-[#2d3319] text-[#fbf8f2] text-[10px] font-cormorant-infant font-bold tracking-[0.16em] uppercase hover:bg-[#8b6f38] transition-colors shadow-sm text-center"
              >
                <MapPin className="w-3.5 h-3.5 text-[#e6c98c] shrink-0" />
                <span>Open in Google Maps</span>
              </a>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="mt-3 px-6 py-1.5 rounded-full bg-[#2d3319] text-[#fbf8f2] font-cormorant-infant font-bold text-[11px] tracking-[0.18em] uppercase hover:bg-[#8b6f38] transition-colors shadow-sm cursor-pointer"
          >
            Close
          </button>
        </motion.div>
      </div>
    </AnimatePresence>
  );

  const modalRoot = typeof document !== 'undefined' ? document.getElementById('modal-root') : null;
  if (modalRoot) {
    return createPortal(modalContent, modalRoot);
  }
  return modalContent;
}

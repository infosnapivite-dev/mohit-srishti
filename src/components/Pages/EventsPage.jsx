import React, { useState } from 'react';
import { motion } from 'framer-motion';
import wardrobeBg from '../../assets/page 4.webp';
import WardrobeModal from '../Modals/WardrobeModal';

export default function EventsPage() {
  const [isWardrobeOpen, setIsWardrobeOpen] = useState(false);

  return (
    <section className="relative w-full aspect-[3000/5400] overflow-hidden select-none bg-[#f4ece1] [container-type:inline-size]">
      {/* Page 4 Background Artwork (Wardrobe Planner) */}
      <img
        src={wardrobeBg}
        alt="Mohit & Srishti - Wardrobe Planner"
        className="absolute inset-0 w-full h-full object-fill pointer-events-none gpu-accelerated"
        loading="eager"
      />

      {/* WARDROBE PLANNER Heading */}
      <div
        className="absolute inset-x-0 flex justify-center text-center px-4 pointer-events-none"
        style={{ top: '21.2%' }}
      >
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="font-cormorant-infant uppercase font-semibold text-[#2d3319] tracking-[0.2em] leading-tight whitespace-nowrap"
          style={{ fontSize: 'clamp(17px, 5.2cqi, 23px)' }}
        >
          Wardrobe Planner
        </motion.h2>
      </div>

      {/* Bottom "OPEN" Button & Lotus-Diamond Divider SVG (matching reference image) */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-x-0 z-10 flex flex-col items-center justify-center px-4 pointer-events-none"
        style={{ top: '82.5%' }}
      >
        <motion.button
          type="button"
          onClick={() => setIsWardrobeOpen(true)}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="w-[44%] min-w-[140px] py-[2.3cqi] rounded-[8px] border border-[#9a7b3e]/85 bg-[#f4ece1]/40 hover:bg-[#9a7b3e]/10 transition-colors duration-200 flex items-center justify-center cursor-pointer pointer-events-auto"
        >
          <span
            className="font-cormorant-infant uppercase font-semibold text-[#9a7b3e] tracking-[0.14em] leading-none"
            style={{ fontSize: 'clamp(12px, 3.8cqi, 16px)' }}
          >
            OPEN
          </span>
        </motion.button>

        {/* Ornamental Diamond-Line-Lotus Divider SVG */}
        <svg
          viewBox="0 0 240 26"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-[46%] min-w-[148px] h-auto mt-[2.6cqi] pointer-events-none"
          aria-hidden="true"
        >
          {/* Left Diamond */}
          <polygon points="8,13 12,9.5 16,13 12,16.5" fill="#9a7b3e" />
          {/* Left Horizontal Line */}
          <line x1="15" y1="13" x2="101" y2="13" stroke="#9a7b3e" strokeWidth="1" />

          {/* Center Lotus Outline */}
          <path
            d="M120 4.5 C118.2 7.5 117.7 11.2 120 15.2 C122.3 11.2 121.8 7.5 120 4.5 Z"
            stroke="#9a7b3e"
            strokeWidth="1.15"
            strokeLinejoin="round"
          />
          <path
            d="M119.5 15.2 C116.5 13.8 115.2 10.5 116.6 6.8 C117.8 8.3 118.8 10.8 119.5 15.2 Z"
            stroke="#9a7b3e"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
          <path
            d="M120.5 15.2 C123.5 13.8 124.8 10.5 123.4 6.8 C122.2 8.3 121.2 10.8 120.5 15.2 Z"
            stroke="#9a7b3e"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
          <path
            d="M118.8 16.2 C114.8 15.8 112.5 13.2 112.2 9.8 C114.6 10.8 116.8 12.8 118.8 16.2 Z"
            stroke="#9a7b3e"
            strokeWidth="1.05"
            strokeLinejoin="round"
          />
          <path
            d="M121.2 16.2 C125.2 15.8 127.5 13.2 127.8 9.8 C125.4 10.8 123.2 12.8 121.2 16.2 Z"
            stroke="#9a7b3e"
            strokeWidth="1.05"
            strokeLinejoin="round"
          />
          <line x1="115.5" y1="18" x2="124.5" y2="18" stroke="#9a7b3e" strokeWidth="1" strokeLinecap="round" />

          {/* Right Horizontal Line */}
          <line x1="139" y1="13" x2="225" y2="13" stroke="#9a7b3e" strokeWidth="1" />
          {/* Right Diamond */}
          <polygon points="224,13 228,9.5 232,13 228,16.5" fill="#9a7b3e" />
        </svg>
      </motion.div>

      <WardrobeModal
        isOpen={isWardrobeOpen}
        onClose={() => setIsWardrobeOpen(false)}
      />
    </section>
  );
}

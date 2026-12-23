import React from 'react';
import { motion } from 'framer-motion';
import wardrobeBg from '../../assets/page 4.webp';

export default function EventsPage() {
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
    </section>
  );
}

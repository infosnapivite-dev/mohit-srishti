import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Instagram } from 'lucide-react';
import lastPageBg from '../../assets/page 7.webp';
import TravelModal from '../Modals/TravelModal';

export default function LastPage() {
  const [isTravelOpen, setIsTravelOpen] = useState(false);

  return (
    <section className="relative w-full aspect-[3000/5400] overflow-hidden select-none bg-[#f4ece1] [container-type:inline-size]">
      {/* Page 7 Background Artwork (RSVP & Plan Your Journey) */}
      <img
        src={lastPageBg}
        alt="Mohit & Srishti - RSVP & Plan Your Journey"
        className="absolute inset-0 w-full h-full object-fill pointer-events-none gpu-accelerated"
        loading="eager"
      />

      {/* Content Stack */}
      <div
        className="absolute inset-x-0 flex flex-col items-center text-center px-5 z-10 pointer-events-auto"
        style={{ top: '10.5%' }}
      >
        {/* RSVP Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="font-cormorant-infant uppercase font-semibold text-[#2d3319] tracking-[0.18em] leading-tight"
          style={{ fontSize: 'clamp(18px, 5.7cqi, 25px)' }}
        >
          RSVP
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-cormorant-infant font-medium text-[#8b6f38] mt-1.5 leading-snug"
          style={{ fontSize: 'clamp(12px, 3.6cqi, 15px)' }}
        >
          We cannot wait to celebrate with you.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="font-cormorant-infant font-medium text-[#8b6f38] mt-2.5 leading-snug"
          style={{ fontSize: 'clamp(12px, 3.6cqi, 15px)' }}
        >
          Lotika . Arun . Kirtan Gupta
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
          className="font-cormorant-infant font-medium text-[#8b6f38] mt-2.5 leading-snug"
          style={{ fontSize: 'clamp(10.5px, 3.25cqi, 13.5px)' }}
        >
          <p>B-32, 3rd Floor, South Extension 2, New Delhi -110049</p>
          <p>9873284950, 9999358770</p>
        </motion.div>

        {/* Ornamental Divider */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0.6 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center justify-center gap-2 my-3.5 sm:my-4 w-28 sm:w-32"
        >
          <span className="h-[1px] flex-1 bg-[#9a7b3e]/60" />
          <span className="text-[#8b6f38] leading-none" style={{ fontSize: 'clamp(8px, 2.4cqi, 11px)' }}>
            ❖
          </span>
          <span className="h-[1px] flex-1 bg-[#9a7b3e]/60" />
        </motion.div>

        {/* PLAN YOUR JOURNEY Heading */}
        <motion.h3
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="font-cormorant-infant uppercase font-semibold text-[#2d3319] tracking-[0.16em] leading-tight whitespace-nowrap"
          style={{ fontSize: 'clamp(17px, 5.4cqi, 23px)' }}
        >
          Plan Your Journey
        </motion.h3>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="font-cormorant-infant font-medium text-[#8b6f38] mt-2 leading-snug"
          style={{ fontSize: 'clamp(12px, 3.6cqi, 15px)' }}
        >
          <p>Join us in Jaipur for the celebrations</p>
          <p>of Mohit &amp; Srishti</p>
        </motion.div>

        {/* VIEW TRAVEL DETAILS Button */}
        <motion.button
          type="button"
          onClick={() => setIsTravelOpen(true)}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, delay: 0.56, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="mt-3.5 sm:mt-4 mb-3.5 sm:mb-4 px-3.5 py-1.5 rounded-md border border-[#9a7b3e]/75 bg-[#f4ece1]/50 hover:bg-[#9a7b3e]/10 transition-colors duration-200 cursor-pointer"
        >
          <span
            className="font-cormorant-infant uppercase font-semibold text-[#2d3319] tracking-[0.12em] whitespace-nowrap flex items-center gap-1.5 leading-none"
            style={{ fontSize: 'clamp(10px, 3.05cqi, 12.5px)' }}
          >
            <span className="text-[#8b6f38]">❖</span> View Travel Details <span className="text-[#8b6f38]">❖</span>
          </span>
        </motion.button>

        {/* Venue & Location Link */}
        <motion.a
          href="https://maps.google.com/?q=Hyatt+Regency+Mansarovar+Jaipur"
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, delay: 0.64, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center text-center group cursor-pointer"
        >
          <p
            className="font-cormorant-infant uppercase font-semibold text-[#2d3319] tracking-[0.06em] leading-snug"
            style={{ fontSize: 'clamp(11px, 3.4cqi, 14px)' }}
          >
            Hyatt Regency Mansarovar,<br />
            Jaipur
          </p>
          <MapPin
            className="w-4 h-4 text-[#8b6f38] mt-1 group-hover:scale-110 transition-transform"
            strokeWidth={1.8}
          />
          <span
            className="font-cormorant-infant text-[#8b6f38] mt-0.5 leading-none"
            style={{ fontSize: 'clamp(9px, 2.6cqi, 11px)' }}
          >
            (Click here for Location)
          </span>
        </motion.a>
      </div>

      {/* Snapivite Instagram Link (Positioned in open space above the center flowers) */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-x-0 z-20 flex justify-center items-center pointer-events-auto select-none"
        style={{ top: '71.5%' }}
      >
        <motion.a
          href="https://www.instagram.com/snapivite"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="group cursor-pointer inline-flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors duration-200"
          title="Visit Snapivite on Instagram"
        >
          <Instagram
            className="w-[12px] h-[12px] sm:w-[13px] sm:h-[13px] text-[#2d3319] group-hover:text-[#9a7b3e] transition-colors duration-200 shrink-0 -translate-y-[1px]"
            strokeWidth={1.9}
          />
          <span className="font-['Cinzel',serif] text-[9.5px] sm:text-[10.5px] font-medium tracking-[0.2em] text-[#2d3319] group-hover:text-[#9a7b3e] transition-colors duration-200 uppercase leading-none select-none translate-y-[0.5px]">
            Snapivite
          </span>
        </motion.a>
      </motion.div>

      <TravelModal
        isOpen={isTravelOpen}
        onClose={() => setIsTravelOpen(false)}
      />
    </section>
  );
}

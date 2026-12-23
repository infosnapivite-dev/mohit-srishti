import React from 'react';
import { motion } from 'framer-motion';
import familiesBg from '../../assets/page 5.webp';

const DiamondDivider = () => (
  <span className="block text-[#9a7b3e] leading-none my-1.5 sm:my-2" style={{ fontSize: 'clamp(6px, 1.8cqi, 8px)' }}>
    ◆
  </span>
);

export default function WardrobePage() {
  return (
    <section className="relative w-full aspect-[3000/5400] overflow-hidden select-none bg-[#f4ece1] [container-type:inline-size]">
      {/* Page 5 Background Artwork (The Families) */}
      <img
        src={familiesBg}
        alt="Mohit & Srishti - The Families"
        className="absolute inset-0 w-full h-full object-fill pointer-events-none gpu-accelerated"
        loading="eager"
      />

      {/* Top Heading & Subtitle */}
      <div
        className="absolute inset-x-0 flex flex-col items-center text-center px-4 pointer-events-none"
        style={{ top: '11.2%' }}
      >
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="font-cormorant-infant uppercase font-semibold text-[#2d3319] tracking-[0.22em] leading-tight whitespace-nowrap"
          style={{ fontSize: 'clamp(18px, 5.7cqi, 25px)' }}
        >
          The Families
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="font-cormorant-infant italic font-semibold text-[#9a7b3e] mt-0.5 leading-tight"
          style={{ fontSize: 'clamp(12px, 3.6cqi, 15px)' }}
        >
          Two homes, one celebration
        </motion.p>
      </div>

      {/* Left Column: THE GROOM'S FAMILY */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="absolute left-[2%] w-[45.5%] flex flex-col items-center text-center px-1 pointer-events-none"
        style={{ top: '44.8%' }}
      >
        <h3
          className="font-cormorant-infant uppercase font-semibold text-[#9a7b3e] tracking-[0.06em] leading-tight mb-0.5 whitespace-nowrap"
          style={{ fontSize: 'clamp(10.5px, 3.2cqi, 13.5px)' }}
        >
          The Groom&apos;s Family
        </h3>

        <DiamondDivider />

        <p
          className="font-cormorant-infant uppercase font-semibold text-[#9a7b3e] tracking-[0.08em] leading-tight mb-0.5"
          style={{ fontSize: 'clamp(8.5px, 2.5cqi, 10.5px)' }}
        >
          Grand Parents
        </p>
        <div
          className="font-cormorant-infant uppercase font-semibold text-[#2d3319] leading-[1.3] tracking-[0.02em]"
          style={{ fontSize: 'clamp(9px, 2.7cqi, 11.5px)' }}
        >
          <p>Smt Nirmala Gupta &amp;</p>
          <p>Shri Ramniwas Gupta</p>
          <p>(Pali)</p>
        </div>

        <DiamondDivider />

        <p
          className="font-cormorant-infant uppercase font-semibold text-[#9a7b3e] tracking-[0.08em] leading-tight mb-0.5"
          style={{ fontSize: 'clamp(8.5px, 2.5cqi, 10.5px)' }}
        >
          Parents
        </p>
        <div
          className="font-cormorant-infant uppercase font-semibold text-[#2d3319] leading-[1.3] tracking-[0.02em]"
          style={{ fontSize: 'clamp(9px, 2.7cqi, 11.5px)' }}
        >
          <p>Smt Lotika Gupta &amp;</p>
          <p>Shri Arun Gupta</p>
        </div>

        <DiamondDivider />

        <p
          className="font-cormorant-infant uppercase font-semibold text-[#9a7b3e] tracking-[0.08em] leading-tight mb-0.5"
          style={{ fontSize: 'clamp(8.5px, 2.5cqi, 10.5px)' }}
        >
          Brother
        </p>
        <p
          className="font-cormorant-infant uppercase font-semibold text-[#2d3319] leading-[1.3] tracking-[0.02em]"
          style={{ fontSize: 'clamp(9px, 2.7cqi, 11.5px)' }}
        >
          Kirtan Gupta
        </p>
      </motion.div>

      {/* Right Column: THE BRIDE'S FAMILY */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="absolute right-[2%] w-[45.5%] flex flex-col items-center text-center px-1 pointer-events-none"
        style={{ top: '44.8%' }}
      >
        <h3
          className="font-cormorant-infant uppercase font-semibold text-[#9a7b3e] tracking-[0.06em] leading-tight mb-0.5 whitespace-nowrap"
          style={{ fontSize: 'clamp(10.5px, 3.2cqi, 13.5px)' }}
        >
          The Bride&apos;s Family
        </h3>

        <DiamondDivider />

        <p
          className="font-cormorant-infant uppercase font-semibold text-[#9a7b3e] tracking-[0.08em] leading-tight mb-0.5"
          style={{ fontSize: 'clamp(8.5px, 2.5cqi, 10.5px)' }}
        >
          Grand Parents
        </p>
        <div
          className="font-cormorant-infant uppercase font-semibold text-[#2d3319] leading-[1.3] tracking-[0.02em]"
          style={{ fontSize: 'clamp(9px, 2.7cqi, 11.5px)' }}
        >
          <p>Smt Shashi Jain &amp; Late</p>
          <p>Shri Mahendra Kumar Jain</p>
          <p>(Delhi)</p>
        </div>

        <DiamondDivider />

        <p
          className="font-cormorant-infant uppercase font-semibold text-[#9a7b3e] tracking-[0.08em] leading-tight mb-0.5"
          style={{ fontSize: 'clamp(8.5px, 2.5cqi, 10.5px)' }}
        >
          Parents
        </p>
        <div
          className="font-cormorant-infant uppercase font-semibold text-[#2d3319] leading-[1.3] tracking-[0.02em]"
          style={{ fontSize: 'clamp(9px, 2.7cqi, 11.5px)' }}
        >
          <p>Smt Rajni Jain &amp;</p>
          <p>Shri Mayank Jain</p>
        </div>

        <DiamondDivider />

        <p
          className="font-cormorant-infant uppercase font-semibold text-[#9a7b3e] tracking-[0.08em] leading-tight mb-0.5"
          style={{ fontSize: 'clamp(8.5px, 2.5cqi, 10.5px)' }}
        >
          Brother
        </p>
        <p
          className="font-cormorant-infant uppercase font-semibold text-[#2d3319] leading-[1.3] tracking-[0.02em]"
          style={{ fontSize: 'clamp(9px, 2.7cqi, 11.5px)' }}
        >
          Alankrit Jain
        </p>
      </motion.div>
    </section>
  );
}

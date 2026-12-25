import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import warmRegardsBg from '../../assets/page 6.webp';
import page6Gif from '../../assets/page 6 gif.gif';

const Diamond = ({ className = 'my-1.5' }) => (
  <span
    className={`block text-[#9a7b3e] leading-none text-center ${className}`}
    style={{ fontSize: 'clamp(6px, 1.7cqi, 8px)' }}
  >
    ◆
  </span>
);

export default function RsvpPage() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isGifLoaded, setIsGifLoaded] = useState(false);
  const [playKey, setPlayKey] = useState(0);
  const canvasRef = useRef(null);
  const gifImgRef = useRef(null);
  const timerRef = useRef(null);

  // Draw the static first frame onto canvas on mount
  useEffect(() => {
    const img = new Image();
    img.src = page6Gif;
    img.onload = () => {
      const canvas = canvasRef.current;
      if (canvas && img.naturalWidth > 0) {
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        }
      }
    };

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handlePlayGifOnce = () => {
    if (isPlaying) return;
    if (timerRef.current) clearTimeout(timerRef.current);
    setIsGifLoaded(false);
    setPlayKey((k) => k + 1);
    setIsPlaying(true);
  };

  const handleGifLoad = () => {
    setIsGifLoaded(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    // 48 frames / 4000ms total duration: capture final frame right before loop & stop
    timerRef.current = setTimeout(() => {
      const canvas = canvasRef.current;
      const img = gifImgRef.current;
      if (canvas && img && img.naturalWidth > 0) {
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        }
      }
      setIsPlaying(false);
      setIsGifLoaded(false);
    }, 3950);
  };

  return (
    <section className="relative w-full aspect-[3000/5400] overflow-hidden select-none bg-[#f4ece1] [container-type:inline-size]">
      {/* Page 6 Background Artwork (Warm Regards) */}
      <img
        src={warmRegardsBg}
        alt="Mohit & Srishti - Warm Regards"
        className="absolute inset-0 w-full h-full object-fill pointer-events-none gpu-accelerated"
        loading="eager"
      />

      {/* Main Content Stack */}
      <div
        className="absolute inset-x-0 flex flex-col items-center text-center px-3 pointer-events-none"
        style={{ top: '9.5%' }}
      >
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="font-cormorant-infant uppercase font-semibold text-[#2d3319] tracking-[0.22em] leading-tight whitespace-nowrap mb-4 sm:mb-5"
          style={{ fontSize: 'clamp(18px, 5.7cqi, 25px)' }}
        >
          Warm Regards
        </motion.h2>

        {/* Upper Two-Column Family Grid */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full grid grid-cols-[1fr_auto_1fr] items-stretch gap-x-2"
        >
          {/* Left Column: TAUJI & CHACHA + BHUA & FUFAJI */}
          <div className="flex flex-col items-center text-center">
            <Diamond className="mb-1.5" />
            <h3
              className="font-cormorant-infant uppercase font-semibold text-[#9a7b3e] tracking-[0.06em] mb-0.5 whitespace-nowrap"
              style={{ fontSize: 'clamp(10px, 3.05cqi, 12.5px)' }}
            >
              Tauji &amp; Chacha
            </h3>
            <div
              className="font-cormorant-infant uppercase font-semibold text-[#2d3319] leading-[1.35] tracking-[0.02em]"
              style={{ fontSize: 'clamp(8.5px, 2.55cqi, 10.5px)' }}
            >
              <p>Pawan - Vidhya</p>
              <p>Deepak - Manisha</p>
            </div>

            <Diamond className="my-1.5" />

            <h3
              className="font-cormorant-infant uppercase font-semibold text-[#9a7b3e] tracking-[0.06em] mb-0.5 whitespace-nowrap"
              style={{ fontSize: 'clamp(10px, 3.05cqi, 12.5px)' }}
            >
              Bhua &amp; Fufaji
            </h3>
            <div
              className="font-cormorant-infant uppercase font-semibold text-[#2d3319] leading-[1.35] tracking-[0.01em]"
              style={{ fontSize: 'clamp(8.5px, 2.55cqi, 10.5px)' }}
            >
              <p className="whitespace-nowrap">Savitri - Lt. Sh. Lal Chand Ji Goyal</p>
              <p>Bharti - Pankaj Ji Gupta</p>
            </div>
          </div>

          {/* Vertical Center Divider Line */}
          <div className="w-[1px] bg-[#9a7b3e]/45 self-stretch my-6" />

          {/* Right Column: PATERNAL FAMILY */}
          <div className="flex flex-col items-center text-center">
            <Diamond className="mb-1.5" />
            <h3
              className="font-cormorant-infant uppercase font-semibold text-[#9a7b3e] tracking-[0.06em] mb-0.5 whitespace-nowrap"
              style={{ fontSize: 'clamp(10px, 3.05cqi, 12.5px)' }}
            >
              Paternal Family
            </h3>
            <div
              className="font-cormorant-infant uppercase font-semibold text-[#2d3319] leading-[1.38] tracking-[0.02em]"
              style={{ fontSize: 'clamp(8.5px, 2.55cqi, 10.5px)' }}
            >
              <p>Chandra Prakash - Geeta</p>
              <p>Lt. Sh. Mahendra Ji - Pushpa</p>
              <p>Ravi - Vijaya</p>
              <p>Dilip - Jayshree</p>
              <p>Dheeraj - Preeti</p>
              <p>&amp; Jindal Family</p>
            </div>
          </div>
        </motion.div>

        {/* COUSINS Section */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center text-center mt-2 sm:mt-3"
        >
          <Diamond className="my-1.5" />
          <h3
            className="font-cormorant-infant uppercase font-semibold text-[#9a7b3e] tracking-[0.08em] mb-0.5"
            style={{ fontSize: 'clamp(10px, 3.05cqi, 12.5px)' }}
          >
            Cousins
          </h3>
          <div
            className="font-cormorant-infant uppercase font-semibold text-[#2d3319] leading-[1.35] tracking-[0.03em]"
            style={{ fontSize: 'clamp(8.5px, 2.55cqi, 10.5px)' }}
          >
            <p>Aditi • Priyanshi</p>
            <p>Priyanshu • Prachi</p>
            <p>Aditya • Cheshta • Nehal</p>
          </div>
        </motion.div>

        {/* NANIHAL FAMILY Section */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="w-full flex flex-col items-center text-center mt-2 sm:mt-3"
        >
          <Diamond className="my-1.5" />
          <h3
            className="font-cormorant-infant uppercase font-semibold text-[#9a7b3e] tracking-[0.08em] mb-1.5"
            style={{ fontSize: 'clamp(10px, 3.05cqi, 12.5px)' }}
          >
            Nanihal Family
          </h3>

          <div className="w-full grid grid-cols-[1fr_auto_1fr] items-stretch gap-x-2">
            {/* Left Nanihal */}
            <div
              className="font-cormorant-infant uppercase font-semibold text-[#2d3319] leading-[1.38] tracking-[0.015em] flex flex-col items-center text-center"
              style={{ fontSize: 'clamp(8.2px, 2.45cqi, 10.2px)' }}
            >
              <p>Sh. Navin Chandra Ji &amp;</p>
              <p>Lt. Smt. Kalawati Devi</p>
              <p>Sushil Ji - Usha</p>
              <p>Lt. Sh. Pawan Ji - Alka</p>
              <p className="whitespace-nowrap">Harshul • Jatin • Ekta • Manav</p>
            </div>

            {/* Vertical Divider */}
            <div className="w-[1px] bg-[#9a7b3e]/45 self-stretch my-1" />

            {/* Right Nanihal */}
            <div
              className="font-cormorant-infant uppercase font-semibold text-[#2d3319] leading-[1.38] tracking-[0.015em] flex flex-col items-center text-center"
              style={{ fontSize: 'clamp(8.2px, 2.45cqi, 10.2px)' }}
            >
              <p>Praveen Ji, Ashok Ji,</p>
              <p>Chandra Prakash Ji, Sunil Ji,</p>
              <p>Mukesh Ji, Kiran Ji, Tarun Ji</p>
              <p>Pradeep Ji, Saurabh Ji, Shubham Ji</p>
              <p className="whitespace-nowrap">&amp; Singhal Family (Barmer &amp; Gunga)</p>
            </div>
          </div>
        </motion.div>

        {/* COMPANY NAME Section */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center text-center mt-2 sm:mt-3"
        >
          <Diamond className="my-1.5" />
          <h3
            className="font-cormorant-infant uppercase font-semibold text-[#9a7b3e] tracking-[0.08em] mb-0.5"
            style={{ fontSize: 'clamp(10px, 3.05cqi, 12.5px)' }}
          >
            Company Name
          </h3>
          <p
            className="font-cormorant-infant uppercase font-semibold text-[#2d3319] leading-tight tracking-[0.03em]"
            style={{ fontSize: 'clamp(8.5px, 2.6cqi, 10.8px)' }}
          >
            Hitech Sweet Water Tech Pvt. Ltd.
          </p>
        </motion.div>
      </div>
      {/* Bottom Animated GIF (Paused on canvas until tapped; plays once for 4s) */}
      <div
        onClick={handlePlayGifOnce}
        className="absolute bottom-0 inset-x-0 z-10 cursor-pointer pointer-events-auto"
        style={{ aspectRatio: '776 / 398' }}
        title="Tap to play animation"
      >
        {/* Static Canvas: hides in the exact same render that the loaded GIF reveals */}
        <canvas
          ref={canvasRef}
          className={`w-full h-full block pointer-events-none ${
            isPlaying && isGifLoaded ? 'opacity-0' : 'opacity-100'
          }`}
        />

        {/* Live GIF reveals only after onLoad fires, then plays once */}
        {isPlaying && (
          <img
            key={playKey}
            ref={gifImgRef}
            src={`${page6Gif}?play=${playKey}`}
            onLoad={handleGifLoad}
            alt="Mohit & Srishti - Animated Illustration"
            className={`absolute inset-0 w-full h-full object-contain pointer-events-none ${
              isGifLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}

        {/* Minimal Pill-Shaped "TAP" Indication above the left tree */}
        {!isPlaying && (
          <div className="absolute left-[15%] top-[18%] pointer-events-none">
            <motion.span
              animate={{ opacity: [0.75, 1, 0.75] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              className="inline-flex items-center justify-center px-3 py-1 rounded-full border border-[#9a7b3e]/65 bg-[#f4e8d7] font-cormorant-infant uppercase font-semibold text-[#8b6f38] tracking-[0.14em] leading-none select-none shadow-sm whitespace-nowrap"
              style={{ fontSize: 'clamp(9px, 2.6cqi, 11.5px)' }}
            >
              Love in Motion
            </motion.span>
          </div>
        )}
      </div>
    </section>
  );
}

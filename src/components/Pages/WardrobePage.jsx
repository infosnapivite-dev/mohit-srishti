import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import familiesBg from '../../assets/page 5.webp';
import groomGif from '../../assets/page 5 groom hello.gif';
import brideGif from '../../assets/page 5 bride hello.gif';

const DiamondDivider = () => (
  <span className="block text-[#9a7b3e] leading-none my-1.5 sm:my-2" style={{ fontSize: 'clamp(6px, 1.8cqi, 8px)' }}>
    ◆
  </span>
);

export default function WardrobePage() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [groomLoaded, setGroomLoaded] = useState(false);
  const [brideLoaded, setBrideLoaded] = useState(false);
  const [playKey, setPlayKey] = useState(0);

  const groomCanvasRef = useRef(null);
  const brideCanvasRef = useRef(null);
  const groomImgRef = useRef(null);
  const brideImgRef = useRef(null);
  const timerRef = useRef(null);

  const bothLoaded = groomLoaded && brideLoaded;

  const drawToCanvas = (canvas, img) => {
    if (canvas && img && (img.naturalWidth || img.width) > 0) {
      const w = img.naturalWidth || img.width;
      const h = img.naturalHeight || img.height;
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.clearRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);
      }
    }
  };

  // Draw static first frame of both GIFs onto canvases on mount
  useEffect(() => {
    const gImg = new Image();
    gImg.src = groomGif;
    gImg.onload = () => drawToCanvas(groomCanvasRef.current, gImg);

    const bImg = new Image();
    bImg.src = brideGif;
    bImg.onload = () => drawToCanvas(brideCanvasRef.current, bImg);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  // Once both GIFs finish loading, play once for 4440ms then freeze on final frame
  useEffect(() => {
    if (!isPlaying || !bothLoaded) return;

    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      drawToCanvas(groomCanvasRef.current, groomImgRef.current);
      drawToCanvas(brideCanvasRef.current, brideImgRef.current);
      setIsPlaying(false);
      setGroomLoaded(false);
      setBrideLoaded(false);
    }, 4390);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [isPlaying, bothLoaded]);

  const handlePlayOnce = () => {
    if (isPlaying) return;
    if (timerRef.current) clearTimeout(timerRef.current);
    setGroomLoaded(false);
    setBrideLoaded(false);
    setPlayKey((k) => k + 1);
    setIsPlaying(true);
  };

  return (
    <section className="relative w-full aspect-[3000/5400] overflow-hidden select-none bg-[#f4ece1] [container-type:inline-size]">
      {/* Page 5 Background Artwork (The Families) */}
      <img
        src={familiesBg}
        alt="Mohit & Srishti - The Families"
        className="absolute inset-0 w-full h-full object-fill pointer-events-none gpu-accelerated"
        loading="eager"
      />

      {/* Interactive Pavilions + Center TAP Zone */}
      <div
        onClick={handlePlayOnce}
        className="absolute inset-x-0 top-[20%] h-[23%] z-10 cursor-pointer pointer-events-auto"
        title="Tap to play animation"
      >
        {/* Groom GIF inside Left Pavilion */}
        <div
          className="absolute w-[18.5%] aspect-square pointer-events-none"
          style={{
            left: '25.2%',
            top: '50%',
            transform: 'translateX(-50%)',
          }}
        >
          <canvas
            ref={groomCanvasRef}
            className={`w-full h-full block pointer-events-none ${
              isPlaying && bothLoaded ? 'opacity-0' : 'opacity-100'
            }`}
          />
          {isPlaying && (
            <img
              key={`groom-${playKey}`}
              ref={groomImgRef}
              src={`${groomGif}?play=${playKey}`}
              onLoad={() => setGroomLoaded(true)}
              alt="Mohit"
              className={`absolute inset-0 w-full h-full object-contain pointer-events-none ${
                bothLoaded ? 'opacity-100' : 'opacity-0'
              }`}
            />
          )}
        </div>

        {/* Bride GIF inside Right Pavilion */}
        <div
          className="absolute w-[18.5%] aspect-square pointer-events-none"
          style={{
            left: '74.8%',
            top: '50%',
            transform: 'translateX(-50%)',
          }}
        >
          <canvas
            ref={brideCanvasRef}
            className={`w-full h-full block pointer-events-none ${
              isPlaying && bothLoaded ? 'opacity-0' : 'opacity-100'
            }`}
          />
          {isPlaying && (
            <img
              key={`bride-${playKey}`}
              ref={brideImgRef}
              src={`${brideGif}?play=${playKey}`}
              onLoad={() => setBrideLoaded(true)}
              alt="Srishti"
              className={`absolute inset-0 w-full h-full object-contain pointer-events-none ${
                bothLoaded ? 'opacity-100' : 'opacity-0'
              }`}
            />
          )}
        </div>

        {/* Minimal Center Pill-Shaped TAP Indicator (hides immediately when playing; solid bg covers center line) */}
        {!isPlaying && (
          <div
            className="absolute pointer-events-none"
            style={{
              left: '50%',
              top: '57%',
              transform: 'translate(-50%, -50%)',
            }}
          >
            <motion.span
              animate={{ opacity: [0.75, 1, 0.75] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              className="inline-flex flex-col items-center justify-center text-center px-2.5 py-1 rounded-full border border-[#9a7b3e]/75 bg-[#f4e8d7] font-cormorant-infant uppercase font-semibold text-[#8b6f38] tracking-[0.11em] leading-[1.15] select-none shadow-sm whitespace-nowrap"
              style={{ fontSize: 'clamp(7.5px, 2.15cqi, 9.5px)' }}
            >
              <span>Greet the</span>
              <span>Couple</span>
            </motion.span>
          </div>
        )}
      </div>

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

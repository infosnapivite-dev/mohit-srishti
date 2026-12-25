import React, { useState, useEffect, useRef, useId } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import mayraBg from '../../assets/events/mayra.webp';
import mayraFlowerTail from '../../assets/events/mayra flower tail.webp';
import sangeetBg1 from '../../assets/events/sangeet 1.webp';
import sangeetBg2 from '../../assets/events/sangeet 2.webp';
import haldiBg from '../../assets/events/haldi.webp';
import haldiBird from '../../assets/events/haldi bird.webp';
import haldiTail1 from '../../assets/events/haldi flower tail 1.webp';
import haldiTail2 from '../../assets/events/haldi flower tail 2.webp';
import weddingBg from '../../assets/events/wedding.webp';
import farewellBg from '../../assets/events/farewell.webp';
import farewellLeftPlant from '../../assets/events/farewell left plant.webp';
import farewellRightPlant from '../../assets/events/farewell right plant.webp';

const EVENT_BG_MAP = {
  mayra: mayraBg,
  'milni-sangeet': sangeetBg2,
  'haldi-carnival': haldiBg,
  'wedding-reception': weddingBg,
  'farewell-brunch': farewellBg,
};

const EventFloralDivider = () => (
  <svg
    className="w-4 h-4 sm:w-5 sm:h-5"
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Outer Tulip Cup */}
    <path
      d="M32 10 C28.5 15 26.5 18 25 19 C23.5 17 21.5 15 20 14 C18.5 22 19.5 34 32 37 C44.5 34 45.5 22 44 14 C42.5 15 40.5 17 39 19 C37.5 18 35.5 15 32 10 Z"
      fill="#6f2022"
    />
    {/* Lighter Inner Center Petal */}
    <path
      d="M32 17 C28.5 22.5 27.5 29.5 32 34.5 C36.5 29.5 35.5 22.5 32 17 Z"
      fill="#a84446"
    />
    {/* Stem */}
    <path
      d="M32 35.5 L32 54"
      stroke="#6f2022"
      strokeWidth="2.8"
      strokeLinecap="round"
    />
    {/* Left Leaf */}
    <path
      d="M31.5 49 C24 49.5 16.5 46 14 39.5 C21 38.5 27.5 42.5 31.5 49 Z"
      fill="#6f2022"
    />
    {/* Right Leaf */}
    <path
      d="M32.5 49 C40 49.5 47.5 46 50 39.5 C43 38.5 36.5 42.5 32.5 49 Z"
      fill="#6f2022"
    />
  </svg>
);

const MAYRA_TAILS = [
  { left: '-1.5%', top: '4%', width: '14.5%', duration: 4.2, delay: 0 },
  { left: '3%', top: '1%', width: '17.5%', duration: 4.8, delay: 0.4 },
  { left: '8.5%', top: '4.5%', width: '14.5%', duration: 3.9, delay: 0.8 },
  { left: '13.5%', top: '0%', width: '15%', duration: 4.5, delay: 0.2 },
  { left: '20%', top: '0%', width: '12.5%', duration: 4.1, delay: 0.6 },
];

const HALDI_TAILS = [
  { src: 'tail1', left: '0%', top: '14%', width: '9.5%', duration: 4.4, delay: 0.1 },
  { src: 'tail1', left: '8.5%', top: '4%', width: '10%', duration: 4.9, delay: 0.5 },
  { src: 'tail1', left: '15.5%', top: '-1%', width: '7.8%', duration: 4.1, delay: 0.2 },
  { src: 'tail1', left: '21%', top: '-1%', width: '9%', duration: 4.6, delay: 0.7 },
  { src: 'tail1', left: '28%', top: '-2%', width: '7.6%', duration: 4.3, delay: 0.3 },
  { src: 'tail1', left: '40%', top: '-1%', width: '8.2%', duration: 4.7, delay: 0.6 },
  { src: 'tail1', left: '44.5%', top: '-2%', width: '7.4%', duration: 4.0, delay: 0.1 },
  { src: 'tail2', left: '49.5%', top: '-1%', width: '9%', duration: 5.0, delay: 0.4 },
  { src: 'tail1', left: '58.5%', top: '0%', width: '8.6%', duration: 4.5, delay: 0.8 },
  { src: 'tail2', left: '62%', top: '-4%', width: '8.6%', duration: 4.8, delay: 0.2 },
  { src: 'tail1', left: '69.5%', top: '-1%', width: '7.6%', duration: 4.2, delay: 0.5 },
  { src: 'tail2', left: '79.5%', top: '-1%', width: '10%', duration: 5.1, delay: 0.3 },
  { src: 'tail1', left: '85%', top: '13%', width: '9%', duration: 4.6, delay: 0.7 },
];

function HaldiHummingbird() {
  const [isFlying, setIsFlying] = useState(false);
  const clipId = useId().replace(/:/g, '');
  const reducedMotion = useReducedMotion();
  // Split the existing artwork at the shoulder so only the wings flap.
  const wingOutline = 'M 770 520 L 800 380 L 1080 20 L 1190 20 L 1290 90 L 1280 280 L 1160 500 L 920 635 L 835 590 Z';
  // Hide the off-page reset so the bird keeps flying left when it re-enters.
  const flightTimes = [0, 0.08, 0.32, 0.52, 0.53, 0.531, 0.54, 0.68, 0.9, 1];

  return (
    <motion.div
      onClick={() => {
        if (!isFlying) setIsFlying(true);
      }}
      className={`absolute z-20 ${isFlying ? 'pointer-events-none' : 'cursor-pointer pointer-events-auto'}`}
      initial={{ opacity: 0 }}
      animate={
        !isFlying || reducedMotion
          ? { opacity: 1, left: '72%', top: '21%' }
          : {
              opacity: [1, 1, 1, 1, 0, 0, 1, 1, 1, 1],
              left: ['72%', '72%', '35%', '-14%', '-14%', '102%', '102%', '88%', '72%', '72%'],
              top: ['21%', '21%', '16%', '18%', '18%', '16%', '16%', '18%', '21%', '21%'],
            }
      }
      transition={
        !isFlying || reducedMotion
          ? { duration: 0.7 }
          : {
              opacity: { duration: 9.5, times: flightTimes, ease: 'linear' },
              left: { duration: 9.5, times: flightTimes, ease: 'easeInOut' },
              top: { duration: 9.5, times: flightTimes, ease: 'easeInOut' },
            }
      }
      onAnimationComplete={() => {
        if (isFlying) setIsFlying(false);
      }}
      style={{ left: '72%', top: '21%', width: '11.5%' }}
      title={isFlying ? undefined : 'Tap to make the bird fly'}
    >
      <motion.div
        animate={
          !isFlying || reducedMotion
            ? { rotate: 0 }
            : { rotate: [0, -10, -22, -17, -17, -20, -20, -14, 0, 0] }
        }
        transition={
          !isFlying || reducedMotion
            ? { duration: 0.3 }
            : { duration: 9.5, times: flightTimes, ease: 'easeInOut' }
        }
        style={{ transformOrigin: '51% 54%' }}
      >
        <motion.svg
          viewBox="0 0 1536 1024"
          className="block w-full h-auto overflow-visible"
          animate={reducedMotion ? undefined : { y: [0, -2, 0] }}
          transition={{ duration: 0.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <defs>
            <clipPath id={`${clipId}-wings`}><path d={wingOutline} /></clipPath>
            <clipPath id={`${clipId}-body`}>
              <path d={`M 0 0 H 1536 V 1024 H 0 Z ${wingOutline}`} clipRule="evenodd" />
            </clipPath>
          </defs>
          {/* Use native SVG transforms around a fixed shoulder. CSS transforms
              on SVG groups can resolve their origin against the clipped image. */}
          <g transform="translate(790 555)">
            <g opacity="0.55" transform="rotate(-12)">
              {!reducedMotion && (
                <animateTransform
                  attributeName="transform" type="rotate"
                  values="-12; 24; -12" dur="0.22s" repeatCount="indefinite"
                />
              )}
              <g>
                {!reducedMotion && (
                  <animateTransform
                    attributeName="transform" type="scale"
                    values="0.88 0.7; 0.95 -0.6; 0.88 0.7"
                    dur="0.22s" begin="-0.055s" repeatCount="indefinite"
                  />
                )}
                <image href={haldiBird} x="0" y="0" width="1536" height="1024"
                  transform="translate(-790 -555)" clipPath={`url(#${clipId}-wings)`} />
              </g>
            </g>
          </g>
          <image href={haldiBird} width="1536" height="1024" clipPath={`url(#${clipId}-body)`} />
          <g transform="translate(790 555)">
            <g>
              {!reducedMotion && (
                <animateTransform
                  attributeName="transform" type="rotate"
                  values="-8; 18; -8" dur="0.22s" repeatCount="indefinite"
                />
              )}
              <g>
                {!reducedMotion && (
                  <animateTransform
                    attributeName="transform" type="scale"
                    values="1 1; 1.08 0.12; 0.92 -0.72; 1.08 0.12; 1 1"
                    keyTimes="0; 0.25; 0.5; 0.75; 1"
                    dur="0.22s" repeatCount="indefinite"
                  />
                )}
                <image href={haldiBird} width="1536" height="1024"
                  transform="translate(-790 -555)" clipPath={`url(#${clipId}-wings)`} />
              </g>
            </g>
          </g>
        </motion.svg>
      </motion.div>

      {/* Minimal Pill-Shaped TAP Indicator near Bird */}
      {!isFlying && (
        <div
          onClick={() => setIsFlying(true)}
          className="absolute pointer-events-auto cursor-pointer"
          style={{ left: '50%', bottom: '105%', transform: 'translateX(-50%)' }}
        >
          <motion.span
            animate={{ opacity: [0.75, 1, 0.75] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="inline-flex items-center justify-center px-[10px] py-[3px] rounded-full border border-[#1e2920]/45 bg-[#e6f3fa]/90 font-cormorant-infant uppercase font-semibold text-[#1e2920] tracking-[0.1em] leading-none select-none shadow-sm whitespace-nowrap"
            style={{ fontSize: 'clamp(7.5px, 2.15cqi, 9.5px)' }}
          >
            Wings of Haldi
          </motion.span>
        </div>
      )}
    </motion.div>
  );
}

const randomSkyStar = () => {
  // Keep stars in the night sky (top 6%–42%, left 7%–93%), avoiding palace dome silhouette
  let left = 7 + Math.random() * 86;
  let top = 6 + Math.random() * 36;
  if (top > 32 && left > 18 && left < 64) {
    top = 8 + Math.random() * 22;
  }
  return { left: `${left.toFixed(1)}%`, top: `${top.toFixed(1)}%` };
};

function SangeetTwinkleStars({ boosted = false }) {
  const [stars, setStars] = useState(() =>
    Array.from({ length: 5 }, (_, idx) => ({
      id: idx,
      tick: 0,
      delay: idx * 0.45,
      ...randomSkyStar(),
    }))
  );

  const relocateStar = (id) => {
    setStars((prev) =>
      prev.map((s) =>
        s.id === id
          ? { ...s, tick: s.tick + 1, delay: boosted ? 0.05 : 0.2, ...randomSkyStar() }
          : s
      )
    );
  };

  return (
    <div className="absolute inset-0 pointer-events-none z-10">
      {stars.map((star) => (
        <motion.div
          key={`${star.id}-${star.tick}`}
          initial={{ opacity: 0, scale: 0.3 }}
          animate={{
            opacity: [0, 0.95, 0],
            scale: [0.3, 1.15, 0.3],
          }}
          transition={{
            duration: boosted ? 1.0 : 2.0,
            delay: boosted ? 0.05 : star.delay,
            ease: 'easeInOut',
          }}
          onAnimationComplete={() => relocateStar(star.id)}
          className="absolute pointer-events-none flex items-center justify-center"
          style={{
            left: star.left,
            top: star.top,
            width: boosted ? 'calc(4.5cqi + 2px)' : '4.5cqi',
            height: boosted ? 'calc(4.5cqi + 2px)' : '4.5cqi',
            transform: 'translate(-50%, -50%)',
            mixBlendMode: 'screen',
          }}
        >
          <svg viewBox="0 0 40 40" className="w-full h-full">
            <defs>
              <linearGradient id={`ray-h-${star.id}`} x1="0%" y1="50%" x2="100%" y2="50%">
                <stop offset="0%" stopColor="#ffbf24" stopOpacity="0" />
                <stop offset="50%" stopColor="#ffe46b" stopOpacity="1" />
                <stop offset="100%" stopColor="#ffbf24" stopOpacity="0" />
              </linearGradient>
              <linearGradient id={`ray-v-${star.id}`} x1="50%" y1="0%" x2="50%" y2="100%">
                <stop offset="0%" stopColor="#ffbf24" stopOpacity="0" />
                <stop offset="50%" stopColor="#ffe46b" stopOpacity="1" />
                <stop offset="100%" stopColor="#ffbf24" stopOpacity="0" />
              </linearGradient>
            </defs>
            <polygon points="2,20 20,18.7 38,20 20,21.3" fill={`url(#ray-h-${star.id})`} />
            <polygon points="20,2 21.3,20 20,38 18.7,20" fill={`url(#ray-v-${star.id})`} />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}

const PINK_PETALS = Array.from({ length: 16 }, (_, i) => ({
  id: i,
  left: `${6 + ((i * 19) % 88)}%`,
  delay: (i * 0.75) % 8,
  duration: 9.5 + (i % 4) * 1.5,
  drift: (i % 2 === 0 ? 1 : -1) * (12 + (i % 3) * 6),
  size: 6.5 + (i % 3) * 1.8,
  color: i % 3 === 0 ? '#f49cb3' : i % 3 === 1 ? '#ed7fa0' : '#f9c2d1',
  rotateStart: (i * 42) % 360,
}));

function MayraPetalBurstLayer({ bursts }) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-20">
      {bursts.map((burst) =>
        burst.petals.map((p) => (
          <motion.div
            key={`${burst.id}-${p.id}`}
            initial={{
              left: p.startLeft,
              top: p.startTop,
              opacity: 0,
              scale: 0.6,
              rotate: p.rotateStart,
            }}
            animate={{
              left: [p.startLeft, p.midLeft, p.endLeft],
              top: [p.startTop, p.midTop, p.endTop],
              opacity: [0, 0.95, 0.9, 0],
              scale: [0.65, 1, 0.95, 0.85],
              rotate: [p.rotateStart, p.rotateStart + 140, p.rotateStart + 280],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              times: [0, 0.45, 1],
              ease: 'easeInOut',
            }}
            className="absolute pointer-events-none"
            style={{
              width: `${p.size}px`,
              height: `${p.size * 1.3}px`,
              background: `radial-gradient(ellipse at 35% 30%, #ff8cb4 0%, ${p.color} 65%, #a31d4e 100%)`,
              borderRadius: '85% 15% 75% 25% / 80% 20% 80% 20%',
              boxShadow: '0 1px 3px rgba(140, 20, 65, 0.25)',
            }}
          />
        ))
      )}
    </div>
  );
}

function PetalBurstLayer({ bursts }) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-20">
      {bursts.map((burst) =>
        burst.petals.map((p) => (
          <motion.div
            key={`${burst.id}-${p.id}`}
            initial={{ top: '-4%', x: 0, opacity: 0, rotate: p.rotateStart }}
            animate={{
              top: ['-4%', '104%'],
              x: [0, p.drift, -p.drift * 0.55, p.drift * 0.45],
              opacity: [0, 0.95, 0.9, 0],
              rotate: [p.rotateStart, p.rotateStart + 260],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              ease: 'linear',
            }}
            className="absolute pointer-events-none"
            style={{
              left: p.left,
              width: `${p.size}px`,
              height: `${p.size * 1.35}px`,
              background: `radial-gradient(ellipse at 35% 30%, #ffe6ee 0%, ${p.color} 65%, #d96484 100%)`,
              borderRadius: '85% 15% 75% 25% / 80% 20% 80% 20%',
              boxShadow: '0 1px 3px rgba(180, 70, 95, 0.22)',
            }}
          />
        ))
      )}
    </div>
  );
}

function PinkPetalsShower() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-20">
      {PINK_PETALS.map((p) => (
        <motion.div
          key={p.id}
          initial={{ top: '-4%', x: 0, opacity: 0, rotate: p.rotateStart }}
          animate={{
            top: ['-4%', '104%'],
            x: [0, p.drift, -p.drift * 0.6, p.drift * 0.5],
            opacity: [0, 0.9, 0.9, 0],
            rotate: [p.rotateStart, p.rotateStart + 240],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute pointer-events-none"
          style={{
            left: p.left,
            width: `${p.size}px`,
            height: `${p.size * 1.35}px`,
            background: `radial-gradient(ellipse at 35% 30%, #ffe6ee 0%, ${p.color} 65%, #d96484 100%)`,
            borderRadius: '85% 15% 75% 25% / 80% 20% 80% 20%',
            boxShadow: '0 1px 3px rgba(180, 70, 95, 0.22)',
          }}
        />
      ))}
    </div>
  );
}

function FarewellPondCanvas() {
  const canvasRef = useRef(null);
  const dropFnRef = useRef(null);
  const [isRippling, setIsRippling] = useState(false);
  const calmTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (calmTimerRef.current) clearTimeout(calmTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const W = 225; // 75% of 300
    const H = 64;  // ~11.8% of 540
    canvas.width = W;
    canvas.height = H;

    let animId;
    let srcPixels = null;
    let curr = new Float32Array(W * H);
    let prev = new Float32Array(W * H);
    const outImg = ctx.createImageData(W, H);
    const out = outImg.data;

    // Precompute elliptical pond mask matching the stone rim in farewell.webp
    // Center around (x = 28% of full width -> ~37% of 75% canvas, y = bottom)
    const mask = new Uint8Array(W * H);
    const ecx = W * 0.36;
    const ecy = H * 1.08;
    const erx = W * 0.62;
    const ery = H * 1.02;
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        const nx = (x - ecx) / erx;
        const ny = (y - ecy) / ery;
        if (nx * nx + ny * ny <= 1.0) {
          mask[y * W + x] = 1;
        }
      }
    }

    const bgImg = new Image();
    bgImg.src = farewellBg;
    bgImg.onload = () => {
      const off = document.createElement('canvas');
      off.width = W;
      off.height = H;
      const octx = off.getContext('2d');
      if (!octx) return;
      // Sample bottom-left 75% width, bottom 11.8% height of farewell.webp
      const sx = 0;
      const sy = bgImg.naturalHeight * 0.882;
      const sw = bgImg.naturalWidth * 0.75;
      const sh = bgImg.naturalHeight * 0.118;
      octx.drawImage(bgImg, sx, sy, sw, sh, 0, 0, W, H);
      srcPixels = octx.getImageData(0, 0, W, H).data;
    };

    dropFnRef.current = (normX, normY) => {
      const cx = Math.floor(normX * W);
      const cy = Math.floor(normY * H);
      const rad = 5;
      for (let dy = -rad; dy <= rad; dy++) {
        for (let dx = -rad; dx <= rad; dx++) {
          const px = cx + dx;
          const py = cy + dy;
          if (px > 1 && px < W - 1 && py > 1 && py < H - 1 && mask[py * W + px]) {
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist <= rad) {
              const falloff = Math.cos((dist / rad) * (Math.PI / 2));
              curr[py * W + px] += 260 * falloff;
            }
          }
        }
      }
    };

    const render = () => {
      if (srcPixels) {
        // 2D Wave PDE step with boundary reflection
        for (let y = 1; y < H - 1; y++) {
          const row = y * W;
          for (let x = 1; x < W - 1; x++) {
            const i = row + x;
            if (!mask[i]) {
              prev[i] = 0;
              continue;
            }
            const nextVal =
              ((curr[i - 1] + curr[i + 1] + curr[i - W] + curr[i + W]) * 0.5 - prev[i]) *
              0.978;
            prev[i] = nextVal;
          }
        }

        // Swap buffers
        const temp = curr;
        curr = prev;
        prev = temp;

        // Render refracted water + specular crests
        for (let y = 0; y < H; y++) {
          const row = y * W;
          for (let x = 0; x < W; x++) {
            const i = row + x;
            const pIdx = i * 4;
            if (!mask[i] || x === 0 || x === W - 1 || y === 0 || y === H - 1) {
              out[pIdx + 3] = 0;
              continue;
            }

            const dx = curr[i - 1] - curr[i + 1];
            const dy = curr[i - W] - curr[i + W];

            // Skip work if completely calm
            if (Math.abs(dx) < 0.08 && Math.abs(dy) < 0.08) {
              out[pIdx + 3] = 0;
              continue;
            }

            const sx = Math.max(0, Math.min(W - 1, Math.round(x + dx * 0.09)));
            const sy = Math.max(0, Math.min(H - 1, Math.round(y + dy * 0.09)));
            const sIdx = (sy * W + sx) * 4;

            const spec = Math.max(0, (dx * 0.35 + dy * 0.65) * 0.45);
            out[pIdx] = Math.min(255, srcPixels[sIdx] + spec);
            out[pIdx + 1] = Math.min(255, srcPixels[sIdx + 1] + spec);
            out[pIdx + 2] = Math.min(255, srcPixels[sIdx + 2] + spec * 0.9);
            out[pIdx + 3] = 255;
          }
        }

        ctx.putImageData(outImg, 0, 0);
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, []);

  const handlePointer = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width;
    const normY = (e.clientY - rect.top) / rect.height;
    if (dropFnRef.current) {
      dropFnRef.current(normX, normY);
    }
    setIsRippling(true);
    if (calmTimerRef.current) clearTimeout(calmTimerRef.current);
    calmTimerRef.current = setTimeout(() => {
      setIsRippling(false);
    }, 2800);
  };

  return (
    <>
      <canvas
        ref={canvasRef}
        onClick={handlePointer}
        onPointerMove={(e) => {
          if (e.buttons > 0) handlePointer(e);
        }}
        className="absolute left-0 bottom-0 w-[75%] h-[11.8%] z-[5] cursor-pointer pointer-events-auto"
        title="Tap the water to create ripples"
      />

      {/* Minimal Pill-Shaped TAP Indicator on Water Pond (hides while rippling) */}
      {!isRippling && (
        <div
          onClick={(e) => {
            if (dropFnRef.current) dropFnRef.current(0.58, 0.52);
            setIsRippling(true);
            if (calmTimerRef.current) clearTimeout(calmTimerRef.current);
            calmTimerRef.current = setTimeout(() => setIsRippling(false), 2800);
          }}
          className="absolute z-20 cursor-pointer pointer-events-auto"
          style={{ left: '44%', bottom: '4%', transform: 'translateX(-50%)' }}
        >
          <motion.span
            animate={{ opacity: [0.75, 1, 0.75] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="inline-flex items-center justify-center px-[11px] py-[3px] rounded-full border border-[#f4ece1]/75 bg-[#3e586e]/75 backdrop-blur-[2px] font-cormorant-infant uppercase font-semibold text-[#f7ead9] tracking-[0.1em] leading-none select-none shadow-sm whitespace-nowrap"
            style={{ fontSize: 'clamp(8px, 2.2cqi, 10px)' }}
          >
            Tap for Ripples
          </motion.span>
        </div>
      )}
    </>
  );
}

function HawanFireCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = 200;
    canvas.height = 200;

    let animId;
    let lastTime = performance.now();
    const startTime = lastTime;

    const cx = canvas.width / 2;
    const baseY = canvas.height * 0.78;

    const flameParticles = [];
    const sparkParticles = [];

    const spawnFlame = (igniteProgress) => {
      const spread = (Math.random() - 0.5) * 20;
      const centerBias = 1 - Math.min(1, Math.abs(spread) / 14);
      flameParticles.push({
        x: cx + spread,
        y: baseY + (Math.random() - 0.5) * 2,
        vx: (Math.random() - 0.5) * 10 - spread * 0.45, // inward convection draft
        vy: -(42 + Math.random() * 38 + centerBias * 26) * (0.45 + 0.55 * igniteProgress),
        life: 0,
        maxLife: 0.4 + Math.random() * 0.34,
        radius: 8 + Math.random() * 8 + centerBias * 5,
        turbPhase: Math.random() * Math.PI * 2,
      });
    };

    const spawnSpark = () => {
      sparkParticles.push({
        x: cx + (Math.random() - 0.5) * 28,
        y: baseY - 6,
        vx: (Math.random() - 0.5) * 26,
        vy: -(65 + Math.random() * 55),
        life: 0,
        maxLife: 0.7 + Math.random() * 0.65,
        size: 1 + Math.random() * 1.4,
      });
    };

    const render = (now) => {
      const dt = Math.max(0.001, Math.min(0.05, (now - lastTime) / 1000));
      lastTime = now;
      const elapsed = Math.max(0.02, (now - startTime) / 1000);
      const ignite = Math.max(0.05, Math.min(1, elapsed / 0.85)); // bottom-to-top ignition ramp

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Spawn new buoyant flame packets & sparks
      const spawnCount = Math.ceil(3 * ignite);
      for (let i = 0; i < spawnCount; i++) {
        spawnFlame(ignite);
      }
      if (Math.random() < 0.35 * ignite) {
        spawnSpark();
      }

      // 1. Warm ambient firelight cast onto the hawan kund
      ctx.save();
      const flicker = 1 + Math.sin(elapsed * 9.5) * 0.05 + Math.sin(elapsed * 17.3) * 0.03;
      const halo = ctx.createRadialGradient(
        cx,
        baseY - 18 * ignite,
        4,
        cx,
        baseY - 18 * ignite,
        Math.max(8, 88 * flicker * ignite)
      );
      halo.addColorStop(0, `rgba(255, 200, 90, ${(0.55 * ignite).toFixed(2)})`);
      halo.addColorStop(0.45, `rgba(255, 115, 20, ${(0.25 * ignite).toFixed(2)})`);
      halo.addColorStop(1, 'rgba(255, 60, 0, 0)');
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.restore();

      // 2. Glowing ember bed at the base of the hawan
      ctx.save();
      const ember = ctx.createRadialGradient(cx, baseY + 2, 2, cx, baseY + 2, 26);
      ember.addColorStop(0, `rgba(255, 220, 120, ${(0.85 * ignite).toFixed(2)})`);
      ember.addColorStop(0.55, `rgba(255, 95, 15, ${(0.55 * ignite).toFixed(2)})`);
      ember.addColorStop(1, 'rgba(180, 30, 0, 0)');
      ctx.fillStyle = ember;
      ctx.beginPath();
      ctx.ellipse(cx, baseY + 2, 26, 9, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // 3. Additive buoyant flame simulation (blackbody color cooling)
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';

      for (let i = flameParticles.length - 1; i >= 0; i--) {
        const p = flameParticles[i];
        p.life += dt;
        if (p.life >= p.maxLife) {
          flameParticles.splice(i, 1);
          continue;
        }

        const t = p.life / p.maxLife;
        // Buoyancy acceleration + upward inward curl turbulence
        p.vy -= 38 * dt;
        const curl = Math.sin(elapsed * 8.5 + p.turbPhase + t * 4) * 32;
        p.vx += (curl - p.vx * 1.8) * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;

        const r = Math.max(1.5, p.radius * (1 - t * 0.78));
        const alpha = (1 - t) * (t < 0.15 ? t / 0.15 : 1) * 0.52;

        // Blackbody temperature colors as flame rises and cools
        let innerColor;
        let midColor;
        if (t < 0.25) {
          innerColor = `rgba(255, 252, 225, ${alpha})`;
          midColor = `rgba(255, 200, 75, ${alpha * 0.75})`;
        } else if (t < 0.6) {
          innerColor = `rgba(255, 185, 50, ${alpha})`;
          midColor = `rgba(255, 100, 15, ${alpha * 0.65})`;
        } else {
          innerColor = `rgba(255, 95, 15, ${alpha * 0.85})`;
          midColor = `rgba(200, 35, 0, ${alpha * 0.4})`;
        }

        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r);
        grad.addColorStop(0, innerColor);
        grad.addColorStop(0.5, midColor);
        grad.addColorStop(1, 'rgba(180, 25, 0, 0)');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 4. Rising drifting sparks/embers
      for (let i = sparkParticles.length - 1; i >= 0; i--) {
        const s = sparkParticles[i];
        s.life += dt;
        if (s.life >= s.maxLife) {
          sparkParticles.splice(i, 1);
          continue;
        }
        const t = s.life / s.maxLife;
        s.vx += (Math.sin(elapsed * 10 + i) * 28 - s.vx * 1.2) * dt;
        s.vy += 18 * dt; // subtle air drag
        s.x += s.vx * dt;
        s.y += s.vy * dt;

        const alpha = (1 - t) * 0.9;
        ctx.fillStyle = `rgba(255, 220, 120, ${alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * (1 - t * 0.4), 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full object-contain pointer-events-none"
    />
  );
}

function DeepakFlameCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = 140;
    canvas.height = 180;

    let animId;
    const start = performance.now();

    const drawFlameLayer = (cx, baseY, width, height, sway, blur, stops) => {
      ctx.save();
      ctx.filter = blur > 0 ? `blur(${blur}px)` : 'none';
      ctx.beginPath();
      ctx.moveTo(cx, baseY);
      ctx.bezierCurveTo(
        cx - width,
        baseY - height * 0.22,
        cx - width * 0.65,
        baseY - height * 0.68,
        cx + sway,
        baseY - height
      );
      ctx.bezierCurveTo(
        cx + width * 0.65,
        baseY - height * 0.68,
        cx + width,
        baseY - height * 0.22,
        cx,
        baseY
      );
      ctx.closePath();

      const grad = ctx.createRadialGradient(
        cx + sway * 0.2,
        baseY - height * 0.35,
        width * 0.08,
        cx + sway * 0.3,
        baseY - height * 0.48,
        height * 0.72
      );
      stops.forEach(([offset, color]) => grad.addColorStop(offset, color));
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.restore();
    };

    const render = (now) => {
      const t = (now - start) / 1000;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const cx = canvas.width / 2;
      const baseY = canvas.height * 0.78;
      const sway = Math.sin(t * 3.8) * 4.5 + Math.sin(t * 7.6) * 2.0;
      const stretch = 1 + Math.sin(t * 4.6) * 0.075 + Math.cos(t * 8.4) * 0.035;

      // 1. Soft warm ambient halo on the brass diya
      ctx.save();
      const halo = ctx.createRadialGradient(cx, baseY - 24, 4, cx, baseY - 24, 66);
      halo.addColorStop(0, 'rgba(255, 210, 110, 0.55)');
      halo.addColorStop(0.4, 'rgba(255, 145, 35, 0.25)');
      halo.addColorStop(1, 'rgba(255, 110, 0, 0)');
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.restore();

      // 2. Outer warm orange flame aura
      drawFlameLayer(cx, baseY, 22, 78 * stretch, sway * 1.15, 3.5, [
        [0, 'rgba(255, 215, 100, 0.9)'],
        [0.45, 'rgba(255, 130, 15, 0.78)'],
        [0.82, 'rgba(235, 70, 0, 0.35)'],
        [1, 'rgba(220, 50, 0, 0)'],
      ]);

      // 3. Mid golden-yellow flame body
      drawFlameLayer(cx, baseY - 2, 14, 58 * stretch, sway * 0.85, 1.2, [
        [0, 'rgba(255, 250, 200, 0.98)'],
        [0.5, 'rgba(255, 200, 55, 0.92)'],
        [0.88, 'rgba(255, 120, 10, 0.45)'],
        [1, 'rgba(255, 95, 0, 0)'],
      ]);

      // 4. Incandescent white-hot inner core
      drawFlameLayer(cx, baseY - 5, 7.5, 34 * stretch, sway * 0.45, 0.6, [
        [0, 'rgba(255, 255, 255, 1)'],
        [0.55, 'rgba(255, 248, 205, 0.95)'],
        [1, 'rgba(255, 210, 90, 0)'],
      ]);

      // 5. Subtle warm wick base
      ctx.save();
      ctx.fillStyle = 'rgba(105, 48, 12, 0.75)';
      ctx.beginPath();
      ctx.ellipse(cx, baseY, 3, 2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full object-contain pointer-events-none"
    />
  );
}

export default function EventDetailModal({ event, onClose }) {
  const [showSangeet2, setShowSangeet2] = useState(false);
  const [isMayraAnimated, setIsMayraAnimated] = useState(false);
  const [isDeepakLit, setIsDeepakLit] = useState(false);
  const [isHawanLit, setIsHawanLit] = useState(false);
  const [isStarsBoosted, setIsStarsBoosted] = useState(false);
  const [petalBursts, setPetalBursts] = useState([]);
  const [mayraPetalBursts, setMayraPetalBursts] = useState([]);

  useEffect(() => {
    setShowSangeet2(false);
    setIsMayraAnimated(false);
    setIsDeepakLit(false);
    setIsHawanLit(false);
    setIsStarsBoosted(false);
    setPetalBursts([]);
    setMayraPetalBursts([]);
  }, [event?.id]);

  const triggerMayraPetals = () => {
    const burstId = Date.now() + Math.random();
    const petals = Array.from({ length: 16 }, (_, i) => {
      const startX = 87 + Math.random() * 10;
      const startY = 38 + Math.random() * 11;
      const endX = 48 + Math.random() * 34; // lands across bride & groom
      const endY = 76 + Math.random() * 14;
      return {
        id: i,
        startLeft: `${startX.toFixed(1)}%`,
        startTop: `${startY.toFixed(1)}%`,
        midLeft: `${(endX + (startX - endX) * 0.45 + (Math.random() - 0.5) * 6).toFixed(1)}%`,
        midTop: `${(startY + (endY - startY) * 0.32 - 3).toFixed(1)}%`,
        endLeft: `${endX.toFixed(1)}%`,
        endTop: `${endY.toFixed(1)}%`,
        delay: Math.random() * 0.6,
        duration: 3.4 + Math.random() * 1.4,
        size: 5.0 + Math.random() * 2.2,
        color: i % 3 === 0 ? '#d93870' : i % 3 === 1 ? '#e84f86' : '#c4285f',
        rotateStart: Math.floor(Math.random() * 360),
      };
    });
    setMayraPetalBursts((prev) => [...prev.slice(-2), { id: burstId, petals }]);
  };

  const triggerPetalBundle = () => {
    const burstId = Date.now() + Math.random();
    const petals = Array.from({ length: 14 }, (_, i) => ({
      id: i,
      left: `${12 + Math.random() * 76}%`,
      delay: Math.random() * 0.85,
      duration: 6.5 + Math.random() * 3.0,
      drift: (Math.random() > 0.5 ? 1 : -1) * (12 + Math.random() * 14),
      size: 6.5 + Math.random() * 3.5,
      color: i % 3 === 0 ? '#f49cb3' : i % 3 === 1 ? '#ed7fa0' : '#f9c2d1',
      rotateStart: Math.floor(Math.random() * 360),
    }));
    setPetalBursts((prev) => [...prev.slice(-2), { id: burstId, petals }]);
  };

  useEffect(() => {
    if (!isStarsBoosted) return;
    const timer = setTimeout(() => setIsStarsBoosted(false), 1400);
    return () => clearTimeout(timer);
  }, [isStarsBoosted]);

  useEffect(() => {
    if (!isMayraAnimated) return;
    const timer = setTimeout(() => {
      setIsMayraAnimated(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, [isMayraAnimated]);

  const modalRoot = typeof document !== 'undefined' ? document.getElementById('modal-root') : null;
  if (!modalRoot) return null;

  const isSangeet = event?.id === 'milni-sangeet';
  const currentBg = event ? EVENT_BG_MAP[event.id] || mayraBg : null;

  return createPortal(
    <AnimatePresence>
      {event && (
        <motion.div
          key={`event-page-${event.id}`}
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.97 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 z-50 w-full h-full bg-[#f4ece1] overflow-hidden select-none pointer-events-auto"
        >
          {/* Full-Page Event Background Artwork */}
          <div
            onClick={() => {
              if (isSangeet && !showSangeet2) {
                setShowSangeet2(true);
              }
            }}
            className={`relative w-full h-full aspect-[3000/5400] max-h-full mx-auto overflow-hidden bg-[#f4ece1] [container-type:inline-size] ${isSangeet && !showSangeet2 ? 'cursor-pointer' : ''
              }`}
          >
            <motion.img
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              src={currentBg}
              alt={`${event.title} Celebration`}
              className="w-full h-full object-fill pointer-events-none"
              loading="eager"
              decoding="async"
            />

            {/* Sangeet 1 Layer on top of Sangeet 2 — smoothly & slowly blends in on click */}
            {isSangeet && (
              <>
                <motion.img
                  src={sangeetBg1}
                  alt="Milni & Sangeet Page 1"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: showSangeet2 ? 1 : 0 }}
                  transition={{ duration: 2, ease: 'easeInOut' }}
                  className="absolute inset-0 w-full h-full object-fill pointer-events-none"
                  loading="eager"
                  decoding="async"
                />

                {/* Golden Flash-Line Stars — each star relocates to a new spot on every blink */}
                {(showSangeet2 || isStarsBoosted) && <SangeetTwinkleStars boosted={isStarsBoosted} />}

                {/* Milni & Sangeet Typography Overlay */}
                <div
                  className="absolute inset-x-0 z-10 flex flex-col items-center text-center px-4 pointer-events-none"
                  style={{ top: '13%' }}
                >
                  <motion.h1
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                    className="font-candlescript font-normal text-white leading-none whitespace-nowrap"
                    style={{ fontSize: 'clamp(36px, 11.8cqi, 56px)' }}
                  >
                    Milni &amp; Sangeet
                  </motion.h1>

                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.75, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="font-cormorant-infant italic font-medium text-white mt-2 leading-tight"
                    style={{ fontSize: 'clamp(13px, 4.2cqi, 18px)' }}
                  >
                    Moonlight moves and midnight grooves
                  </motion.p>

                  {/* Small Floral Icon */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.7 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.65, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
                    className="my-2.5"
                  >
                    <EventFloralDivider />
                  </motion.div>

                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.75, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
                    className="font-cormorant-infant uppercase font-semibold text-white tracking-[0.14em] leading-tight"
                    style={{ fontSize: 'clamp(11px, 3.4cqi, 14.5px)' }}
                  >
                    28<sup className="text-[0.65em] lowercase align-super">th</sup> February 2027
                  </motion.p>

                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.75, delay: 0.58, ease: [0.22, 1, 0.36, 1] }}
                    className="font-cormorant-infant uppercase font-semibold text-white tracking-[0.16em] mt-1 leading-tight"
                    style={{ fontSize: 'clamp(10px, 3.1cqi, 13px)' }}
                  >
                    6:30 PM Onwards
                  </motion.p>
                </div>

                {/* Minimal Pill-Shaped Twinkle Stars Indicator in Right Night Sky (boosts stars glow for 1.4s) */}
                {!isStarsBoosted && (
                  <div
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsStarsBoosted(true);
                    }}
                    className="absolute z-20 cursor-pointer pointer-events-auto"
                    style={{ right: '8%', top: '44%' }}
                  >
                    <motion.span
                      animate={{ opacity: [0.75, 1, 0.75] }}
                      transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                      className="inline-flex items-center justify-center px-[11px] py-[3px] rounded-full border border-[#ffe46b]/65 bg-[#121c36]/80 font-cormorant-infant uppercase font-semibold text-[#ffe46b] tracking-[0.1em] leading-none select-none shadow-sm whitespace-nowrap"
                      style={{ fontSize: 'clamp(8px, 2.2cqi, 10px)' }}
                    >
                      Twinkle Stars
                    </motion.span>
                  </div>
                )}

                {/* Minimal Pill-Shaped Light the Night Indicator near Bottom-Right Candles (hides after click) */}
                {!showSangeet2 && (
                  <div
                    className="absolute z-20 pointer-events-none"
                    style={{ right: '6%', bottom: '15%' }}
                  >
                    <motion.span
                      animate={{ opacity: [0.75, 1, 0.75] }}
                      transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                      className="inline-flex items-center justify-center px-[11px] py-[3px] rounded-full border border-[#ffe46b]/65 bg-[#121c36]/80 font-cormorant-infant uppercase font-semibold text-[#ffe46b] tracking-[0.1em] leading-none select-none shadow-sm whitespace-nowrap"
                      style={{ fontSize: 'clamp(8px, 2.2cqi, 10px)' }}
                    >
                      Light the Night
                    </motion.span>
                  </div>
                )}
              </>
            )}

            {/* Mayra Elements & Typography */}
            {event.id === 'mayra' && (
              <>
                {/* Continuous Gently Swaying Hanging Flower Tails */}
                <div className="absolute left-0 top-0 w-[34%] h-[36%] z-10 pointer-events-none">
                  {MAYRA_TAILS.map((tail, idx) => (
                    <motion.img
                      key={idx}
                      src={mayraFlowerTail}
                      alt=""
                      initial={{ opacity: 0, y: -12 }}
                      animate={{
                        opacity: 1,
                        y: 0,
                        rotate: [-1.8, 1.8, -1.8],
                      }}
                      transition={{
                        opacity: { duration: 0.7, delay: 0.1 + idx * 0.08 },
                        y: { duration: 0.8, delay: 0.1 + idx * 0.08, ease: [0.22, 1, 0.36, 1] },
                        rotate: {
                          duration: tail.duration,
                          delay: tail.delay,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        },
                      }}
                      className="absolute h-auto object-contain pointer-events-none"
                      style={{
                        left: `${parseFloat(tail.left) * (100 / 34)}%`,
                        top: `${parseFloat(tail.top) * (100 / 36)}%`,
                        width: `${parseFloat(tail.width) * (100 / 34)}%`,
                        transformOrigin: 'top center',
                      }}
                    />
                  ))}
                </div>

                {/* Bougainvillea Petals Shower from Right Plant onto the Couple */}
                <MayraPetalBurstLayer bursts={mayraPetalBursts} />

                {/* Clickable Right Bougainvillea Plant + Tap for Petals Button */}
                <div
                  onClick={triggerMayraPetals}
                  className="absolute right-0 top-[35%] w-[18%] h-[23%] z-20 cursor-pointer pointer-events-auto"
                  title="Tap for petals"
                >
                  <div className="absolute right-[12%] -top-[6%]">
                    <motion.span
                      animate={{ opacity: [0.75, 1, 0.75] }}
                      transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                      whileTap={{ scale: 0.94 }}
                      className="inline-flex items-center justify-center px-[9px] py-[3px] rounded-full border border-[#8f2529]/55 bg-[#f7ead9]/90 font-cormorant-infant uppercase font-semibold text-[#8f2529] tracking-[0.1em] leading-none select-none shadow-sm whitespace-nowrap"
                      style={{ fontSize: 'clamp(7.5px, 2cqi, 9px)' }}
                    >
                      Tap for Petals
                    </motion.span>
                  </div>
                </div>

                {/* Clickable Brass Deepak (Diya) with Realistic Procedural Flame */}
                <div
                  onClick={() => setIsDeepakLit(true)}
                  className="absolute z-20 cursor-pointer pointer-events-auto flex items-center justify-center"
                  style={{
                    left: '16.7%',
                    top: '90.6%',
                    width: '14%',
                    height: '10%',
                    transform: 'translate(calc(-50% - 1px), calc(-50% + 2px))',
                  }}
                  title={isDeepakLit ? 'Deepak is lit' : 'Tap to light Deepak'}
                >
                  {/* Minimal Pill-Shaped TAP Indicator near Deepak */}
                  {!isDeepakLit && (
                    <div
                      onClick={() => setIsDeepakLit(true)}
                      className="absolute pointer-events-auto cursor-pointer"
                      style={{ left: '86%', top: '82%', transform: 'translateY(-50%)' }}
                    >
                      <motion.span
                        animate={{ opacity: [0.75, 1, 0.75] }}
                        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                        className="inline-flex items-center justify-center px-[11px] py-[3px] rounded-full border border-[#8f2529]/55 bg-[#f7ead9] font-cormorant-infant uppercase font-semibold text-[#8f2529] tracking-[0.1em] leading-none select-none shadow-sm whitespace-nowrap"
                        style={{ fontSize: 'clamp(8px, 2.2cqi, 10px)' }}
                      >
                        Light the Deepak
                      </motion.span>
                    </div>
                  )}

                  <AnimatePresence>
                    {isDeepakLit && (
                      <motion.div
                        key="deepak-flame"
                        initial={{ opacity: 0, scale: 0.55 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.25, transition: { duration: 0.35 } }}
                        transition={{ duration: 0.9, ease: 'easeInOut' }}
                        className="w-full h-full pointer-events-none"
                      >
                        <DeepakFlameCanvas />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Mayra Heading, Subtitle, Flower Icon, Date & Time */}
                <div
                  className="absolute inset-x-0 flex flex-col items-center text-center px-4 pointer-events-none"
                  style={{ top: '12%' }}
                >
                  <motion.h1
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                    className="font-candlescript font-normal text-[#8f2529] leading-none"
                    style={{ fontSize: 'clamp(42px, 13.5cqi, 64px)' }}
                  >
                    Mayra
                  </motion.h1>

                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.75, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="font-cormorant-infant italic font-semibold text-[#8f2529] mt-1.5 leading-tight"
                    style={{ fontSize: 'clamp(14px, 4.4cqi, 19px)' }}
                  >
                    Rishton ki dor
                  </motion.p>

                  {/* Small Floral Icon */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.7 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.65, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
                    className="my-2"
                  >
                    <EventFloralDivider />
                  </motion.div>

                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.75, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
                    className="font-cormorant-infant uppercase font-semibold text-[#8f2529] tracking-[0.12em] leading-tight"
                    style={{ fontSize: 'clamp(11px, 3.4cqi, 14.5px)' }}
                  >
                    28<sup className="text-[0.65em] lowercase align-super">th</sup> February 2027
                  </motion.p>

                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.75, delay: 0.58, ease: [0.22, 1, 0.36, 1] }}
                    className="font-cormorant-infant uppercase font-semibold text-[#8f2529] tracking-[0.14em] mt-1 leading-tight"
                    style={{ fontSize: 'clamp(10px, 3.1cqi, 13px)' }}
                  >
                    11:00 AM Onwards
                  </motion.p>
                </div>
              </>
            )}

            {/* Haldi & Carnival Elements & Typography */}
            {event.id === 'haldi-carnival' && (
              <>
                {/* Hanging Marigold & Bell Flower Tails */}
                {HALDI_TAILS.map((tail, idx) => (
                  <motion.img
                    key={idx}
                    src={tail.src === 'tail2' ? haldiTail2 : haldiTail1}
                    alt=""
                    initial={{ opacity: 0, y: -12 }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      rotate: [-1.6, 1.6, -1.6],
                    }}
                    transition={{
                      opacity: { duration: 0.65, delay: 0.05 + idx * 0.04 },
                      y: { duration: 0.75, delay: 0.05 + idx * 0.04, ease: [0.22, 1, 0.36, 1] },
                      rotate: {
                        duration: tail.duration,
                        delay: tail.delay,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      },
                    }}
                    className="absolute h-auto object-contain pointer-events-none"
                    style={{
                      left: tail.left,
                      top: tail.top,
                      width: tail.width,
                      transformOrigin: 'top center',
                    }}
                  />
                ))}

                <HaldiHummingbird />

                {/* Haldi & Carnival Typography */}
                <div
                  className="absolute inset-x-0 z-10 flex flex-col items-center text-center px-4 pointer-events-none"
                  style={{ top: '25.5%' }}
                >
                  <motion.h1
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                    className="font-candlescript font-normal text-[#1e2920] leading-none whitespace-nowrap"
                    style={{ fontSize: 'clamp(34px, 11.2cqi, 52px)' }}
                  >
                    Haldi &amp; Carnival
                  </motion.h1>

                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.75, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="font-cormorant-infant italic font-semibold text-[#1e2920] mt-2 leading-tight"
                    style={{ fontSize: 'clamp(13px, 4.2cqi, 18px)' }}
                  >
                    Jashn-e-rang, jashn-e-khushi
                  </motion.p>

                  {/* Small Floral Icon */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.7 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.65, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
                    className="my-2"
                  >
                    <EventFloralDivider />
                  </motion.div>

                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.75, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
                    className="font-cormorant-infant uppercase font-semibold text-[#1e2920] tracking-[0.14em] leading-tight"
                    style={{ fontSize: 'clamp(11px, 3.4cqi, 14.5px)' }}
                  >
                    1<sup className="text-[0.65em] lowercase align-super">st</sup> March 2027
                  </motion.p>

                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.75, delay: 0.58, ease: [0.22, 1, 0.36, 1] }}
                    className="font-cormorant-infant uppercase font-semibold text-[#1e2920] tracking-[0.14em] mt-1 leading-tight"
                    style={{ fontSize: 'clamp(10px, 3.1cqi, 13px)' }}
                  >
                    11:00 AM Onwards
                  </motion.p>
                </div>
              </>
            )}

            {/* Wedding Reception Typography, Minimal Pink Petals & Interactive Hawan Fire */}
            {event.id === 'wedding-reception' && (
              <>
                <PinkPetalsShower />
                <PetalBurstLayer bursts={petalBursts} />

                {/* Minimal Pill-Shaped "TAP FOR PETALS" Button near the Sun */}
                <div
                  onClick={triggerPetalBundle}
                  className="absolute z-20 cursor-pointer pointer-events-auto"
                  style={{ left: '22%', top: '20.5%', transform: 'translate(-50%, -50%)' }}
                  title="Tap for pink petals"
                >
                  <motion.span
                    animate={{ opacity: [0.75, 1, 0.75] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                    whileTap={{ scale: 0.94 }}
                    className="inline-flex items-center justify-center px-[9px] py-[3px] rounded-full border border-[#7a1f24]/55 bg-[#f7ead9]/90 font-cormorant-infant uppercase font-semibold text-[#7a1f24] tracking-[0.1em] leading-none select-none shadow-sm whitespace-nowrap"
                    style={{ fontSize: 'clamp(7.5px, 2cqi, 9px)' }}
                  >
                    Tap for Petals
                  </motion.span>
                </div>

                <div
                  className="absolute inset-x-0 z-10 flex flex-col items-center text-center px-4 pointer-events-none"
                  style={{ top: '25.5%' }}
                >
                  <motion.h1
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                    className="font-candlescript font-normal text-[#7a1f24] leading-none whitespace-nowrap"
                    style={{ fontSize: 'clamp(30px, 10cqi, 46px)' }}
                  >
                    Wedding Reception
                  </motion.h1>

                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.75, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="font-cormorant-infant italic font-semibold text-[#7a1f24] mt-2 leading-tight"
                    style={{ fontSize: 'clamp(13px, 4.2cqi, 18px)' }}
                  >
                    Walking into forever
                  </motion.p>

                  {/* Small Floral Icon */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.7 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.65, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
                    className="my-2"
                  >
                    <EventFloralDivider />
                  </motion.div>

                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.75, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
                    className="font-cormorant-infant uppercase font-semibold text-[#7a1f24] tracking-[0.14em] leading-tight"
                    style={{ fontSize: 'clamp(11px, 3.4cqi, 14.5px)' }}
                  >
                    1<sup className="text-[0.65em] lowercase align-super">st</sup> March 2027
                  </motion.p>

                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.75, delay: 0.58, ease: [0.22, 1, 0.36, 1] }}
                    className="font-cormorant-infant uppercase font-semibold text-[#7a1f24] tracking-[0.14em] mt-1 leading-tight"
                    style={{ fontSize: 'clamp(10px, 3.1cqi, 13px)' }}
                  >
                    6:30 PM Onwards
                  </motion.p>
                </div>

                {/* Clickable Hawan Kund Fire */}
                <div
                  onClick={() => setIsHawanLit(true)}
                  className={`absolute z-20 flex items-center justify-center ${
                    isHawanLit ? 'pointer-events-none' : 'cursor-pointer pointer-events-auto'
                  }`}
                  style={{
                    left: '45.2%',
                    top: '82.6%',
                    width: '14.8%',
                    height: '11%',
                    transform: 'translate(calc(-50% + 2px), calc(-50% - 6px))',
                  }}
                  title={isHawanLit ? 'Sacred Hawan is lit' : 'Tap to light Hawan'}
                >
                  {isHawanLit && (
                    <motion.div
                      key="hawan-fire"
                      initial={{ opacity: 0, scaleY: 0.1, scaleX: 0.75 }}
                      animate={{ opacity: 1, scaleY: 1, scaleX: 1 }}
                      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                      style={{ transformOrigin: '50% 80%' }}
                      className="w-full h-full pointer-events-none"
                    >
                      <HawanFireCanvas />
                    </motion.div>
                  )}

                  {/* Minimal Pill-Shaped TAP Indicator below Hawan */}
                  {!isHawanLit && (
                    <div
                      onClick={() => setIsHawanLit(true)}
                      className="absolute pointer-events-auto cursor-pointer"
                      style={{ left: '50%', top: '92%', transform: 'translateX(-50%)' }}
                    >
                      <motion.span
                        animate={{ opacity: [0.75, 1, 0.75] }}
                        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                        className="inline-flex items-center justify-center px-[11px] py-[3px] rounded-full border border-[#7a1f24]/55 bg-[#f7ead9]/90 font-cormorant-infant uppercase font-semibold text-[#7a1f24] tracking-[0.1em] leading-none select-none shadow-sm whitespace-nowrap"
                        style={{ fontSize: 'clamp(8px, 2.2cqi, 10px)' }}
                      >
                        Bless with Agni
                      </motion.span>
                    </div>
                  )}
                </div>
              </>
            )}

            {/* Farewell Brunch Elements & Typography */}
            {event.id === 'farewell-brunch' && (
              <>
                {/* Interactive Real-Physics Water Pond Ripples */}
                <FarewellPondCanvas />

                {/* Bottom-Left Floral Plant */}
                <motion.img
                  src={farewellLeftPlant}
                  alt=""
                  initial={{ opacity: 0, x: -10, y: 10 }}
                  animate={{
                    opacity: 1,
                    x: 0,
                    y: 0,
                    rotate: [-2.2, 2.2, -2.2],
                  }}
                  transition={{
                    opacity: { duration: 0.75, delay: 0.1 },
                    x: { duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] },
                    y: { duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] },
                    rotate: { duration: 3.6, repeat: Infinity, ease: 'easeInOut' },
                  }}
                  className="absolute -left-[2.5%] -bottom-[1.5%] h-auto object-contain pointer-events-none z-10"
                  style={{ width: '38%', transformOrigin: 'bottom left' }}
                />

                {/* Bottom-Right Floral Plant */}
                <motion.img
                  src={farewellRightPlant}
                  alt=""
                  initial={{ opacity: 0, x: 10, y: 10 }}
                  animate={{
                    opacity: 1,
                    x: 0,
                    y: 0,
                    rotate: [2.2, -2.2, 2.2],
                  }}
                  transition={{
                    opacity: { duration: 0.75, delay: 0.15 },
                    x: { duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] },
                    y: { duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] },
                    rotate: { duration: 3.3, repeat: Infinity, ease: 'easeInOut' },
                  }}
                  className="absolute -right-[5.5%] -bottom-[1.5%] h-auto object-contain pointer-events-none z-10"
                  style={{ width: '30%', transformOrigin: 'bottom right' }}
                />

                {/* Farewell Brunch Typography */}
                <div
                  className="absolute inset-x-0 z-10 flex flex-col items-center text-center px-4 pointer-events-none"
                  style={{ top: '8.5%' }}
                >
                  <motion.h1
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                    className="font-candlescript font-normal text-[#7a1f24] leading-none whitespace-nowrap"
                    style={{ fontSize: 'clamp(34px, 11.2cqi, 52px)' }}
                  >
                    Farewell Brunch
                  </motion.h1>

                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.75, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="font-cormorant-infant font-semibold text-[#7a1f24] mt-1.5 leading-tight"
                    style={{ fontSize: 'clamp(13px, 4.2cqi, 18px)' }}
                  >
                    One Last Toast Together
                  </motion.p>

                  {/* Small Floral Icon */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.7 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.65, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
                    className="my-2"
                  >
                    <EventFloralDivider />
                  </motion.div>

                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.75, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
                    className="font-cormorant-infant uppercase font-semibold text-[#7a1f24] tracking-[0.14em] leading-tight"
                    style={{ fontSize: 'clamp(11px, 3.4cqi, 14.5px)' }}
                  >
                    2<sup className="text-[0.65em] lowercase align-super">nd</sup> March 2027
                  </motion.p>

                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.75, delay: 0.58, ease: [0.22, 1, 0.36, 1] }}
                    className="font-cormorant-infant uppercase font-semibold text-[#7a1f24] tracking-[0.14em] mt-1 leading-tight"
                    style={{ fontSize: 'clamp(10px, 3.1cqi, 13px)' }}
                  >
                    8:00 AM Onwards
                  </motion.p>
                </div>
              </>
            )}

            {/* Top-Right Close 'X' Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onClose();
              }}
              onPointerUp={(e) => {
                e.stopPropagation();
                onClose();
              }}
              className="absolute top-4 right-4 z-40 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/40 hover:bg-black/65 active:scale-90 text-white backdrop-blur-md flex items-center justify-center shadow-lg border border-white/25 transition-all cursor-pointer pointer-events-auto"
              aria-label="Close"
              title="Close"
            >
              <svg
                className="w-4 h-4 sm:w-5 sm:h-5 text-white"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    modalRoot
  );
}

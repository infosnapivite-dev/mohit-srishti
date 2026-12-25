import React, { useState } from 'react';
import { motion } from 'framer-motion';
import upperFlapImg from '../../assets/envelope upper flap.webp';
import remainingImg from '../../assets/envelope bottom flap.webp';
import envelopeSealImg from '../../assets/envelope seal.webp';

/**
 * EnvelopeOpening Component
 * 1. envelope bottom flap.webp placed at background
 * 2. envelope upper flap.webp animated opening SLOWLY from FRONT side (positive 3D rotateX coming towards camera)
 * 3. envelope seal.png placed in center of envelope
 * 4. Smooth blend effect dissolving when envelope opens
 */
export default function EnvelopeOpening({ onOpenStart, onVideoStart, onOpenComplete }) {
  const [isOpening, setIsOpening] = useState(false);

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);
    if (onOpenStart) {
      onOpenStart();
    }

    // Start Page 1 video 2 seconds before envelope slide finishes (5650ms - 2000ms = 3650ms)
    setTimeout(() => {
      if (onVideoStart) {
        onVideoStart();
      }
    }, 3650);

    // Slide down time for bottom envelope to smoothly slide off-screen (1.8s delay + 3.8s slide = 5.6s)
    setTimeout(() => {
      if (onOpenComplete) {
        onOpenComplete();
      }
    }, 5650);
  };

  return (
    <div 
      className="relative w-full h-full min-h-full flex items-center justify-center bg-transparent overflow-hidden select-none cursor-pointer"
      onClick={handleOpen}
      title="Tap anywhere to open envelope"
    >
      {/* 3D Perspective Stage for Envelope Flap - slight zoom (scale-[1.05]) to eliminate left/right edge gap */}
      <div 
        className="relative w-full aspect-[888/1600] flex items-center justify-center scale-[1.05]"
        style={{ 
          perspective: 1800,
          WebkitPerspective: 1800,
        }}
      >
        {/* Layer 1: Bottom Remaining Envelope Card (Animates down after 1s delay when upper flap animates) */}
        <motion.div
          className="absolute inset-0 w-full h-full z-10 pointer-events-none"
          initial={{ y: '0%', opacity: 1, scale: 1.045 }}
          animate={
            isOpening
              ? {
                  y: '115%',
                  opacity: 1,
                  scale: 1.045,
                }
              : { y: '0%', opacity: 1, scale: 1.045 }
          }
          transition={{
            y: {
              delay: isOpening ? 1.8 : 0,
              duration: 3.8,
              ease: [0.25, 0.1, 0.25, 1],
            },
          }}
        >
          <img
            src={remainingImg}
            alt="Envelope Background Body"
            className="w-full h-full object-cover pointer-events-none"
          />
        </motion.div>

        {/* Layer 2: Upper Flap (Opens from FRONT SIDE lifting forward towards the viewer) */}
        <motion.div
          className="absolute inset-0 w-full h-full z-20 pointer-events-none"
          style={{
            marginTop: '-2px',
            transformOrigin: '50% 0%',
            transformStyle: 'preserve-3d',
            WebkitTransformStyle: 'preserve-3d',
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
          }}
          initial={{ rotateX: 0, opacity: 1, scale: 1.045 }}
          animate={
            isOpening
              ? {
                  // Positive rotateX brings the flap tip forward towards the viewer (front side opening)
                  rotateX: [0, 50, 110, 180],
                  opacity: [1, 1, 0.8, 0],
                  scale: 1.045,
                }
              : { rotateX: 0, opacity: 1, scale: 1.045 }
          }
          transition={{
            duration: 3.2,
            times: [0, 0.35, 0.7, 1],
            ease: [0.25, 0.1, 0.25, 1],
          }}
        >
          <img
            src={upperFlapImg}
            alt="Envelope Opening Upper Flap"
            className="w-full h-full object-cover pointer-events-none"
          />
        </motion.div>

        {/* Layer 3: Golden Wax Seal Centered on Envelope */}
        <div 
          className="absolute z-30 pointer-events-auto flex items-center justify-center"
          style={{
            left: '50%',
            top: '61.5%',
            transform: 'translate(-50%, -50%)',
          }}
        >
          <motion.div
            className="envelope-wax-seal rounded-full cursor-pointer drop-shadow-xl"
            initial={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            animate={
              isOpening
                ? {
                    opacity: 0,
                    scale: 0.94,
                    filter: 'blur(4px)',
                  }
                : { opacity: 1, scale: 1, filter: 'blur(0px)' }
            }
            transition={{
              duration: 1.1,
              ease: [0.25, 0.1, 0.25, 1],
            }}
          >
            <img
              src={envelopeSealImg}
              alt="MS Wax Seal"
              className="w-full h-full object-contain pointer-events-none"
            />
          </motion.div>
        </div>

        {/* Layer 4: Compact Elegant Pill "CLICK TO OPEN" Button */}
        <div
          className="absolute inset-x-0 z-30 pointer-events-auto flex justify-center items-center cursor-pointer select-none"
          style={{ bottom: 'calc(5.5% + 8px)' }}
        >
          <motion.div
            initial={{ opacity: 1, y: 0 }}
            animate={
              isOpening
                ? { opacity: 0, y: 10, pointerEvents: 'none' }
                : { opacity: 1, y: 0 }
            }
            transition={{ duration: 0.45, ease: 'easeOut' }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full border border-[#9b6a38]/85 bg-[#f4ece1]/85 backdrop-blur-[2px] shadow-sm hover:bg-[#9b6a38]/10 transition-colors duration-200 whitespace-nowrap flex items-center justify-center text-center cursor-pointer"
          >
            <span className="font-['Cinzel',serif] text-[9px] sm:text-[10px] font-medium tracking-[0.12em] text-[#1e3a58] uppercase select-none whitespace-nowrap block leading-none text-center pl-[0.12em]">
              CLICK TO OPEN
            </span>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

import React, { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import homeVideo from '../../assets/page 1.webm';
import ganeshImg from '../../assets/ganesh ji.webp';
import heroLogoImg from '../../assets/hero logo.webp';

export default function HomePage({ isVideoReady = true, isOpeningStarted = false }) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [showContent, setShowContent] = useState(false);
  const [isVideoEnded, setIsVideoEnded] = useState(false);

  const paintFrameToCanvas = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (video && canvas && video.videoWidth > 0) {
      if (canvas.width !== video.videoWidth) {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
      }
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      }
    }
  };

  // Prime video on tap (isOpeningStarted) so mobile Safari decodes & paints frame 0 behind the opening flaps
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !isOpeningStarted || isVideoReady) return;

    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          if (!isVideoReady) {
            paintFrameToCanvas();
            video.pause();
            try {
              video.currentTime = 0;
            } catch (e) { }
          }
        })
        .catch(() => { });
    }
  }, [isOpeningStarted, isVideoReady]);

  // Start playing the video and smoothly reveal overlay elements when isVideoReady becomes true
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isVideoReady) {
      setIsVideoEnded(false);
      try {
        video.currentTime = 0;
      } catch (e) { }
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          video.muted = true;
          video.play().catch(() => { });
        });
      }

      const contentTimer = setTimeout(() => {
        setShowContent(true);
      }, 350);

      return () => clearTimeout(contentTimer);
    } else if (!isOpeningStarted) {
      video.pause();
      try {
        video.currentTime = 0;
      } catch (e) { }
      setShowContent(false);
      setIsVideoEnded(false);
    }
  }, [isVideoReady, isOpeningStarted]);

  // Monitor video frame by frame:
  // 1. Draw frames onto canvasRef as an indestructible fallback.
  // 2. Pause right before video ends so mobile Safari never wipes the frame buffer to black.
  useEffect(() => {
    let animId;
    const syncFrame = () => {
      const video = videoRef.current;

      if (video) {
        if (!video.paused) {
          paintFrameToCanvas();
        }

        if (video.duration > 0 && video.currentTime >= video.duration - 0.08) {
          video.pause();
          try {
            video.currentTime = video.duration - 0.08;
          } catch (e) { }
          paintFrameToCanvas();
          setIsVideoEnded(true);
          return;
        }
      }

      animId = requestAnimationFrame(syncFrame);
    };

    if (isVideoReady) {
      animId = requestAnimationFrame(syncFrame);
    }

    return () => {
      if (animId) cancelAnimationFrame(animId);
    };
  }, [isVideoReady]);

  const handleLoadedData = () => {
    const video = videoRef.current;
    if (video && !isVideoReady) {
      try {
        if (video.currentTime === 0) {
          video.currentTime = 0.001;
        }
      } catch (e) { }
      paintFrameToCanvas();
    }
  };

  const handleVideoEnded = () => {
    const video = videoRef.current;
    if (video && video.duration > 0) {
      try {
        video.currentTime = Math.max(0, video.duration - 0.08);
      } catch (e) { }
      video.pause();
    }
    setIsVideoEnded(true);
  };

  return (
    <section className="relative w-full aspect-[3000/5400] overflow-hidden select-none bg-[#f4ece1] [container-type:inline-size]">
      {/* Indestructible Fallback Canvas: holds frame 0 while flaps open & final frame after playback */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
      />

      {/* Background Video (Page 1) */}
      <video
        ref={videoRef}
        src={homeVideo}
        playsInline
        muted
        loop={false}
        preload="auto"
        onLoadedData={handleLoadedData}
        onSeeked={paintFrameToCanvas}
        onEnded={handleVideoEnded}
        className="absolute inset-0 w-full h-full object-cover pointer-events-none gpu-accelerated"
      />

      {/* Page 1 Overlay Content (Positioned in the sky area above the palace, scaled via cqi so it never overlaps on smaller screens) */}
      <div
        className="absolute inset-x-0 z-10 flex flex-col items-center text-center px-3 pointer-events-none desktop-page-overlay"
        style={{ top: '1.8%' }}
      >
        {/* Lord Ganesha Icon */}
        <motion.img
          src={ganeshImg}
          alt="Lord Ganesha"
          initial={{ opacity: 0, scale: 0.9, y: 10 }}
          animate={showContent ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.9, y: 10 }}
          transition={{ duration: 0.85, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          className="object-contain drop-shadow-sm"
          style={{ width: '9.2cqi', marginBottom: '1.2cqi' }}
        />

        {/* Hindi Mantras */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={showContent ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="text-[#7d2125] font-medium tracking-wide"
          style={{ fontSize: '2.75cqi', lineHeight: 1.32, marginBottom: '0.6cqi' }}
        >
          <p>|| श्री गणेशाय नमः ||</p>
          <p>|| श्री मेहंदीपुर बालाजी ||</p>
          <p>|| पितर जी नमः ||</p>
        </motion.div>

        {/* Hero Emblem Logo */}
        <motion.img
          src={heroLogoImg}
          alt="Mohit & Srishti Logo"
          initial={{ opacity: 0, scale: 0.92, y: 12 }}
          animate={showContent ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.92, y: 12 }}
          transition={{ duration: 0.9, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="object-contain drop-shadow-sm"
          style={{ width: '29.5cqi', marginBottom: '1.5cqi' }}
        />

        {/* Invitation Text */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={showContent ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.85, delay: 0.68, ease: [0.22, 1, 0.36, 1] }}
          className="font-cormorant-infant text-[#2c5530] font-semibold tracking-wide"
          style={{ fontSize: '3.95cqi', lineHeight: 1.2, marginBottom: '5.2cqi' }}
        >
          <p>With God’s blessings,</p>
          <p>we invite you to the wedding of</p>
        </motion.div>

        {/* Couple Names */}
        <motion.h1
          initial={{ opacity: 0, y: 14, scale: 0.97 }}
          animate={showContent ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 14, scale: 0.97 }}
          transition={{ duration: 0.95, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="text-[#7d2125] leading-none flex items-baseline justify-center whitespace-nowrap"
        >
          <span
            className="font-bickham font-normal pr-1"
            style={{ fontSize: '10.8cqi' }}
          >
            Mohit
          </span>
          <span
            className="font-cormorant-infant italic font-medium px-1.5"
            style={{ fontSize: '3.6cqi' }}
          >
            and
          </span>
          <span
            className="font-bickham font-normal pl-0.5"
            style={{ fontSize: '10.8cqi' }}
          >
            Srishti
          </span>
        </motion.h1>
      </div>

      {/* Bottom Center Scroll Indicator (Reveals after intro video completes) */}
      {isVideoEnded && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-x-0 z-20 flex justify-center pointer-events-none"
          style={{ bottom: 'calc(8% - 3px)' }}
        >
          <div className="inline-flex flex-col items-center gap-0.5 drop-shadow-[0_1px_2px_rgba(244,236,225,0.9)]">
            <motion.span
              animate={{ y: [0, 3, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              className="inline-flex items-center justify-center"
            >
              <ChevronDown className="w-4 h-4 text-[#7d2125]" strokeWidth={2.2} />
            </motion.span>
            <span
              className="font-cormorant-infant uppercase font-bold text-[#7d2125] tracking-[0.18em] leading-none"
              style={{ fontSize: 'clamp(9.5px, 2.7cqi, 11.5px)' }}
            >
              Scroll
            </span>
          </div>
        </motion.div>
      )}
    </section>
  );
}

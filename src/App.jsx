import React, { useState, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import IPhoneFrame from './components/Chassis/IPhoneFrame';
import EnvelopeOpening from './components/Envelope/EnvelopeOpening';
import HomePage from './components/Pages/HomePage';
import CouplePage from './components/Pages/CouplePage';
import CountdownPage from './components/Pages/CountdownPage';
import EventsPage from './components/Pages/EventsPage';
import WardrobePage from './components/Pages/WardrobePage';
import RsvpPage from './components/Pages/RsvpPage';
import LastPage from './components/Pages/LastPage';
import page2Bg from './assets/page 2.webp';
import page3Bg from './assets/page 3.webp';
import page4Bg from './assets/page 4.webp';
import page5Bg from './assets/page 5.webp';
import page6Bg from './assets/page 6.webp';
import page7Bg from './assets/page 7.webp';
import mayraEventBg from './assets/events/mayra.webp';
import mayraFlowerTail from './assets/events/mayra flower tail.webp';
import sangeetEventVideo from './assets/events/sangeet.mp4';
import haldiEventBg from './assets/events/haldi.webp';
import haldiBird from './assets/events/haldi bird.webp';
import haldiTail1 from './assets/events/haldi flower tail 1.webp';
import haldiTail2 from './assets/events/haldi flower tail 2.webp';
import weddingEventBg from './assets/events/wedding.webp';
import farewellEventBg from './assets/events/farewell.webp';
import farewellLeftPlant from './assets/events/farewell left plant.webp';
import farewellRightPlant from './assets/events/farewell right plant.webp';
import wardrobePage1 from './assets/wardrobe/page-1.jpg.webp';
import wardrobePage2 from './assets/wardrobe/page-2.jpg.webp';
import wardrobePage3 from './assets/wardrobe/page-3.jpg.webp';
import wardrobePage4 from './assets/wardrobe/page-4.jpg.webp';
import wardrobePage5 from './assets/wardrobe/page-5.jpg.webp';
import bgSong from './assets/Chaudhary - compressed 160kbps - trimmed 50s.mp3';
import { preloadImages } from './utils/imagePreloader';
import './styles/iphone-mockup.css';

export default function App() {
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);
  const [isOpeningStarted, setIsOpeningStarted] = useState(false);
  const [isVideoReady, setIsVideoReady] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const scrollContainerRef = useRef(null);
  const lenisRef = useRef(null);
  const audioRef = useRef(null);
  const currentPageRef = useRef(0);
  const isAnimatingScrollRef = useRef(false);
  const scrollLockTimerRef = useRef(null);

  // Silently preload all page backgrounds in the background on initial load
  useEffect(() => {
    preloadImages([
      page2Bg,
      page3Bg,
      page4Bg,
      page5Bg,
      page6Bg,
      page7Bg,
      mayraEventBg,
      mayraFlowerTail,
      haldiEventBg,
      haldiBird,
      haldiTail1,
      haldiTail2,
      weddingEventBg,
      farewellEventBg,
      farewellLeftPlant,
      farewellRightPlant,
      wardrobePage1,
      wardrobePage2,
      wardrobePage3,
      wardrobePage4,
      wardrobePage5,
    ]);
    if (typeof document !== 'undefined' && document.fonts?.load) {
      document.fonts.load('1em Candlescript').catch(() => {});
    }
  }, []);

  // Initialize Lenis + fixed page-by-page scroll on the mobile scroll container once envelope is opened
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!isEnvelopeOpen || !container) return;

    const contentEl = container.firstElementChild;
    const lenis = new Lenis({
      wrapper: container,
      content: contentEl,
      duration: 0.9,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: false,
      touchMultiplier: 0,
    });

    lenisRef.current = lenis;
    currentPageRef.current = 0;

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    const reqId = requestAnimationFrame(raf);

    const isModalOpen = () => {
      const modalRoot = document.getElementById('modal-root');
      return Boolean(modalRoot && modalRoot.childElementCount > 0);
    };

    const scrollToPage = (nextIndex) => {
      const sections = contentEl ? Array.from(contentEl.children) : [];
      if (!sections.length) return;

      const clamped = Math.max(0, Math.min(sections.length - 1, nextIndex));
      if (clamped === currentPageRef.current && isAnimatingScrollRef.current) return;

      currentPageRef.current = clamped;
      isAnimatingScrollRef.current = true;
      if (scrollLockTimerRef.current) clearTimeout(scrollLockTimerRef.current);

      const maxScrollTop = Math.max(0, container.scrollHeight - container.clientHeight);
      const targetTop = Math.min(sections[clamped].offsetTop, maxScrollTop);

      lenis.scrollTo(targetTop, {
        duration: 0.85,
        easing: (t) => 1 - Math.pow(1 - t, 3),
        lock: true,
      });

      scrollLockTimerRef.current = setTimeout(() => {
        isAnimatingScrollRef.current = false;
      }, 920);
    };

    const handleWheel = (e) => {
      if (isModalOpen()) return;
      e.preventDefault();
      if (isAnimatingScrollRef.current) return;
      if (Math.abs(e.deltaY) < 4) return;

      const direction = e.deltaY > 0 ? 1 : -1;
      scrollToPage(currentPageRef.current + direction);
    };

    let touchStartY = 0;
    const handleTouchStart = (e) => {
      if (e.touches.length === 1) {
        touchStartY = e.touches[0].clientY;
      }
    };

    const handleTouchMove = (e) => {
      if (isModalOpen() || e.touches.length !== 1) return;
      if (Math.abs(touchStartY - e.touches[0].clientY) > 6) {
        e.preventDefault();
      }
    };

    const handleTouchEnd = (e) => {
      if (isModalOpen() || isAnimatingScrollRef.current || !e.changedTouches.length) return;
      const deltaY = touchStartY - e.changedTouches[0].clientY;
      if (Math.abs(deltaY) < 28) return;

      const direction = deltaY > 0 ? 1 : -1;
      scrollToPage(currentPageRef.current + direction);
    };

    const handleKeyDown = (e) => {
      if (isModalOpen()) return;
      if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ') {
        e.preventDefault();
        if (!isAnimatingScrollRef.current) scrollToPage(currentPageRef.current + 1);
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        if (!isAnimatingScrollRef.current) scrollToPage(currentPageRef.current - 1);
      }
    };

    container.addEventListener('wheel', handleWheel, { passive: false });
    container.addEventListener('touchstart', handleTouchStart, { passive: true });
    container.addEventListener('touchmove', handleTouchMove, { passive: false });
    container.addEventListener('touchend', handleTouchEnd, { passive: true });
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      cancelAnimationFrame(reqId);
      if (scrollLockTimerRef.current) clearTimeout(scrollLockTimerRef.current);
      container.removeEventListener('wheel', handleWheel);
      container.removeEventListener('touchstart', handleTouchStart);
      container.removeEventListener('touchmove', handleTouchMove);
      container.removeEventListener('touchend', handleTouchEnd);
      window.removeEventListener('keydown', handleKeyDown);
      lenis.destroy();
      lenisRef.current = null;
      isAnimatingScrollRef.current = false;
    };
  }, [isEnvelopeOpen]);

  const handleScrollToTop = () => {
    currentPageRef.current = 0;
    isAnimatingScrollRef.current = false;
    if (scrollLockTimerRef.current) clearTimeout(scrollLockTimerRef.current);
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { duration: 1.2, lock: true });
    } else if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleReplayEnvelope = () => {
    currentPageRef.current = 0;
    isAnimatingScrollRef.current = false;
    if (scrollLockTimerRef.current) clearTimeout(scrollLockTimerRef.current);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setIsMuted(false);
    setIsOpeningStarted(false);
    setIsVideoReady(false);
    setIsEnvelopeOpen(false);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  };

  const handleStartMusic = () => {
    setIsOpeningStarted(true);
    const audio = audioRef.current;
    if (audio) {
      audio.muted = isMuted;
      audio.play().catch(() => {});
    }
  };

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    const audio = audioRef.current;
    if (audio) {
      audio.muted = nextMuted;
      if (!nextMuted && audio.paused) {
        audio.play().catch(() => {});
      }
    }
  };

  return (
    <div className="desktop-viewport-container">
      <IPhoneFrame>
        <div id="phone-screen-viewport" className="relative w-full h-full bg-[#f4ece1] overflow-hidden">
          {/* Continuous Scrolling Wedding Website (Pages 1 through 7) */}
          <main
            id="mockup-scroll-container"
            ref={scrollContainerRef}
            className={`w-full h-full bg-[#f4ece1] ${isEnvelopeOpen ? 'inner-app-scroll' : 'overflow-hidden pointer-events-none'
              }`}
          >
            {/* Continuous Page Sections Stack (Zero crop, exact aspect ratio matching mobile screens) */}
            <div className="w-full flex flex-col bg-[#f4ece1]">
              {/* Page 1: page 1.webm */}
              <HomePage
                isVideoReady={isVideoReady || isEnvelopeOpen}
                isOpeningStarted={isOpeningStarted}
              />

              {/* Page 2: page 2.webp */}
              <CouplePage />

              {/* Page 3: page 3.webp */}
              <CountdownPage />

              {/* Page 4: page 4.webp */}
              <EventsPage />

              {/* Page 5: page 5.webp */}
              <WardrobePage />

              {/* Page 6: page 6.webp */}
              <RsvpPage />

              {/* Page 7: page 7.webp */}
              <LastPage
                onScrollToTop={handleScrollToTop}
                onReplayEnvelope={handleReplayEnvelope}
              />
            </div>
          </main>

          {/* Background Wedding Music */}
          <audio ref={audioRef} src={bgSong} loop preload="auto" />

          {/* Silently preload Sangeet event video once envelope opens so it plays instantly */}
          {isEnvelopeOpen && (
            <video
              src={sangeetEventVideo}
              preload="auto"
              muted
              playsInline
              aria-hidden="true"
              className="absolute w-px h-px opacity-0 pointer-events-none"
            />
          )}

          {/* Top-Left Volume Toggle Button (Visible once envelope opening starts) */}
          <AnimatePresence>
            {(isOpeningStarted || isEnvelopeOpen) && (
              <motion.button
                type="button"
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                onClick={handleToggleMute}
                className="absolute top-4 left-4 z-[60] w-9 h-9 rounded-full bg-black/40 hover:bg-black/60 active:scale-90 text-white backdrop-blur-md flex items-center justify-center shadow-md border border-white/25 transition-all cursor-pointer pointer-events-auto"
                aria-label={isMuted ? 'Unmute music' : 'Mute music'}
                title={isMuted ? 'Unmute music' : 'Mute music'}
              >
                {isMuted ? (
                  <VolumeX className="w-4 h-4 text-white" />
                ) : (
                  <Volume2 className="w-4 h-4 text-white" />
                )}
              </motion.button>
            )}
          </AnimatePresence>

          {/* Modal Portal Root (Mounted at Phone Viewport level to avoid scroll scaling distortion) */}
          <div id="modal-root" className="absolute inset-0 z-50 pointer-events-none overflow-hidden" />

          {/* Interactive Opening Envelope Overlay */}
          <AnimatePresence>
            {!isEnvelopeOpen && (
              <motion.div
                key="opening-envelope-overlay"
                className="absolute inset-0 z-40 w-full h-full"
                initial={{ opacity: 1 }}
                exit={{
                  opacity: 0,
                  transition: { duration: 0.35, ease: 'easeOut' }
                }}
              >
                <EnvelopeOpening
                  onOpenStart={handleStartMusic}
                  onVideoStart={() => setIsVideoReady(true)}
                  onOpenComplete={() => setIsEnvelopeOpen(true)}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </IPhoneFrame>
    </div>
  );
}

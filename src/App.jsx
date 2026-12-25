import React, { useState, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { motion, AnimatePresence } from 'framer-motion';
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
import sangeetEventBg from './assets/events/sangeet 1.webp';
import sangeetEventBg2 from './assets/events/sangeet 2.webp';
import haldiEventBg from './assets/events/haldi.webp';
import haldiBird from './assets/events/haldi bird.webp';
import haldiTail1 from './assets/events/haldi flower tail 1.webp';
import haldiTail2 from './assets/events/haldi flower tail 2.webp';
import weddingEventBg from './assets/events/wedding.webp';
import farewellEventBg from './assets/events/farewell.webp';
import farewellLeftPlant from './assets/events/farewell left plant.webp';
import farewellRightPlant from './assets/events/farewell right plant.webp';
import { preloadImages } from './utils/imagePreloader';
import './styles/iphone-mockup.css';

export default function App() {
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);
  const [isOpeningStarted, setIsOpeningStarted] = useState(false);
  const [isVideoReady, setIsVideoReady] = useState(false);
  const scrollContainerRef = useRef(null);
  const lenisRef = useRef(null);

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
      sangeetEventBg,
      sangeetEventBg2,
      haldiEventBg,
      haldiBird,
      haldiTail1,
      haldiTail2,
      weddingEventBg,
      farewellEventBg,
      farewellLeftPlant,
      farewellRightPlant,
    ]);
  }, []);

  // Initialize Lenis smooth scroll on the mobile scroll container once envelope is opened
  useEffect(() => {
    if (!isEnvelopeOpen || !scrollContainerRef.current) return;

    const lenis = new Lenis({
      wrapper: scrollContainerRef.current,
      content: scrollContainerRef.current.firstElementChild,
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    const reqId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(reqId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [isEnvelopeOpen]);

  const handleScrollToTop = () => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { duration: 1.5 });
    } else if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleReplayEnvelope = () => {
    setIsOpeningStarted(false);
    setIsVideoReady(false);
    setIsEnvelopeOpen(false);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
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
                  onOpenStart={() => setIsOpeningStarted(true)}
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

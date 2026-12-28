import React, { useState } from 'react';
import { motion } from 'framer-motion';
import celebrationsBg from '../../assets/page 3.webp';
import EventDetailModal from '../Modals/EventDetailModal';

const EVENTS = [
  {
    id: 'mayra',
    title: 'MAYRA',
    day: '28',
    suffix: 'TH',
    rest: 'FEBRUARY 2027 • 11:00 AM ONWARDS',
    top: '43.3%',
  },
  {
    id: 'milni-sangeet',
    title: 'MILNI & SANGEET',
    day: '28',
    suffix: 'TH',
    rest: 'FEBRUARY 2027 • 6:30 PM ONWARDS',
    top: '53.0%',
  },
  {
    id: 'haldi-carnival',
    title: 'HALDI & CARNIVAL',
    day: '1',
    suffix: 'ST',
    rest: 'MARCH 2027 • 11:00 AM ONWARDS',
    top: '62.3%',
  },
  {
    id: 'wedding-reception',
    title: 'WEDDING RECEPTION',
    day: '1',
    suffix: 'ST',
    rest: 'MARCH 2027 • 6:30 PM ONWARDS',
    top: '71.3%',
  },
  {
    id: 'farewell-brunch',
    title: 'FAREWELL BRUNCH',
    day: '2',
    suffix: 'ND',
    rest: 'MARCH 2027 • 8:00 AM ONWARDS',
    top: '79.8%',
  },
];

export default function CountdownPage() {
  const [selectedEvent, setSelectedEvent] = useState(null);

  return (
    <section className="relative w-full aspect-[3000/5400] overflow-hidden select-none bg-[#f4ece1] [container-type:inline-size]">
      {/* Page 3 Background Artwork (Stacked Event Cards) */}
      <img
        src={celebrationsBg}
        alt="Mohit & Srishti - The Celebrations"
        className="absolute inset-0 w-full h-full object-fill pointer-events-none gpu-accelerated"
        loading="eager"
      />

      {/* Top Heading & Subtitle */}
      <div
        className="absolute inset-x-0 flex flex-col items-center text-center px-4 pointer-events-none"
        style={{ top: '12.2%' }}
      >
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="font-cormorant-infant uppercase font-semibold text-[#2d3319] tracking-[0.22em] leading-tight whitespace-nowrap"
          style={{ fontSize: 'clamp(17px, 5.4cqi, 24px)' }}
        >
          The Celebrations
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="font-cormorant-infant italic font-semibold text-[#9a7b3e] mt-1 leading-tight"
          style={{ fontSize: 'clamp(11px, 3.3cqi, 14px)' }}
        >
          Click Each Event to View
        </motion.p>
      </div>

      {/* 5 Clickable Event Cards Positioned Centered Inside Each Stacked Card */}
      {EVENTS.map((ev, index) => (
        <div
          key={ev.id}
          onClick={() => {
            if (!selectedEvent) setSelectedEvent(ev);
          }}
          className={`absolute w-[78%] h-[8%] flex flex-col items-center justify-center text-center ${
            selectedEvent ? 'pointer-events-none' : 'cursor-pointer pointer-events-auto'
          }`}
          style={{
            left: '50%',
            top: ev.top,
            transform: 'translate(-50%, -50%)',
          }}
          title={`Click to view ${ev.title}`}
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.7, delay: 0.2 + index * 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <h3
              className="font-cormorant-infant uppercase font-semibold text-[#2d3319] tracking-[0.1em] leading-tight whitespace-nowrap"
              style={{ fontSize: 'clamp(12px, 3.8cqi, 16px)' }}
            >
              {ev.title}
            </h3>
            <p
              className="font-cormorant-infant uppercase font-semibold text-[#2d3319] tracking-[0.06em] mt-0.5 leading-tight whitespace-nowrap"
              style={{ fontSize: 'clamp(8px, 2.35cqi, 10px)' }}
            >
              {ev.day}
              <sup className="text-[0.65em] align-super">{ev.suffix}</sup> {ev.rest}
            </p>
          </motion.div>
        </div>
      ))}

      {/* Event Background Modal */}
      <EventDetailModal
        event={selectedEvent}
        onClose={() => setSelectedEvent(null)}
      />
    </section>
  );
}

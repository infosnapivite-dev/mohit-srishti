import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar } from 'lucide-react';
import coupleBg from '../../assets/page 2.webp';

export default function CouplePage() {
  const [daysRemaining, setDaysRemaining] = useState('000');

  useEffect(() => {
    const calculateDays = () => {
      // Wedding start date: February 28, 2027
      const weddingDate = new Date('2027-02-28T00:00:00');
      const now = new Date();
      const difference = weddingDate.getTime() - now.getTime();

      if (difference > 0) {
        const days = Math.ceil(difference / (1000 * 60 * 60 * 24));
        setDaysRemaining(String(days).padStart(3, '0'));
      } else {
        setDaysRemaining('000');
      }
    };

    calculateDays();
    const interval = setInterval(calculateDays, 1000 * 60 * 60);
    return () => clearInterval(interval);
  }, []);

  const handleAddToCalendar = () => {
    const title = encodeURIComponent('Mohit & Srishti Wedding Celebration');
    const details = encodeURIComponent(
      'Join us in celebrating the wedding of Mohit & Srishti at Hyatt Regency Mansarovar, Jaipur.'
    );
    const location = encodeURIComponent('Hyatt Regency Mansarovar, Jaipur, Rajasthan, India');
    const dates = '20270228T060000Z/20270301T183000Z';

    const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${dates}&details=${details}&location=${location}`;
    window.open(googleCalendarUrl, '_blank');
  };

  const digits = daysRemaining.split('');
  const digitLeftPositions = ['30.6%', '50%', '69.4%'];

  return (
    <section className="relative w-full aspect-[3000/5400] overflow-hidden select-none bg-[#f4ece1] [container-type:inline-size]">
      {/* Page 2 Background Artwork */}
      <img
        src={coupleBg}
        alt="Mohit & Srishti - Countdown"
        className="absolute inset-0 w-full h-full object-fill pointer-events-none gpu-accelerated"
        loading="eager"
      />

      {/* Top Heading: THE CELEBRATIONS BEGIN IN */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-x-0 flex justify-center text-center px-4 pointer-events-none"
        style={{ top: '28.8%' }}
      >
        <h2
          className="font-cormorant-infant uppercase font-semibold text-[#2d3b1e] tracking-[0.14em] whitespace-nowrap"
          style={{ fontSize: 'clamp(10px, 3.2cqi, 13.5px)' }}
        >
          The Celebrations Begin In
        </h2>
      </motion.div>

      {/* 3 Flip-Card Countdown Digits Centered Inside Each Frame */}
      {digits.map((digit, idx) => (
        <div
          key={idx}
          className="absolute flex items-center justify-center pointer-events-none"
          style={{
            left: digitLeftPositions[idx],
            top: '50%',
            transform: 'translate(-50%, -50%)',
          }}
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.88 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, delay: 0.15 + idx * 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="font-cormorant-infant font-bold text-[#2d3b1e] leading-none select-none inline-block"
            style={{ fontSize: 'clamp(38px, 12.8cqi, 56px)' }}
          >
            {digit}
          </motion.span>
        </div>
      ))}

      {/* Bottom Details: DAYS, Dates, Venue, Add to Calendar */}
      <div
        className="absolute inset-x-0 flex flex-col items-center text-center px-4 z-10"
        style={{ top: '66.6%' }}
      >
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="font-cormorant-infant font-bold uppercase text-[#2d3b1e] tracking-[0.14em] leading-none mb-2"
          style={{ fontSize: 'clamp(16px, 5cqi, 21px)' }}
        >
          Days
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="font-cormorant-infant font-semibold uppercase text-[#2d3b1e] tracking-[0.08em] leading-tight"
          style={{ fontSize: 'clamp(9.5px, 2.9cqi, 11.5px)' }}
        >
          28<sup className="text-[0.65em] align-super">TH</sup> FEB - 1<sup className="text-[0.65em] align-super">ST</sup> MAR 2027
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
          className="font-cormorant-infant font-semibold uppercase text-[#2d3b1e] tracking-[0.18em] my-0.5 leading-none"
          style={{ fontSize: 'clamp(7.5px, 2.1cqi, 9px)' }}
        >
          AT
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="font-cormorant-infant font-semibold uppercase text-[#2d3b1e] tracking-[0.05em] leading-tight mb-2.5"
          style={{ fontSize: 'clamp(8.5px, 2.65cqi, 10.5px)' }}
        >
          HYATT REGENCY MANSAROVAR, JAIPUR
        </motion.p>

        {/* Add Events to Calendar Button */}
        <motion.button
          type="button"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={handleAddToCalendar}
          className="inline-flex items-center justify-center gap-1.5 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-lg border border-[#9c824c]/75 bg-[#f4ece1]/50 hover:bg-[#9c824c]/10 transition-colors duration-200 cursor-pointer pointer-events-auto"
        >
          <Calendar className="w-3 h-3 text-[#7d683b] shrink-0" strokeWidth={1.8} />
          <span
            className="font-cormorant-infant font-semibold uppercase text-[#7d683b] tracking-[0.11em] whitespace-nowrap leading-none"
            style={{ fontSize: 'clamp(7.5px, 2.1cqi, 9px)' }}
          >
            Add Events to Calendar
          </span>
        </motion.button>
      </div>
    </section>
  );
}

'use client';

import React, { useState, useEffect } from 'react';

export default function FloatingCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const roomsSection = document.getElementById('rooms');
      const bookingSection = document.getElementById('booking');

      if (!roomsSection || !bookingSection) return;

      const roomsTop = roomsSection?.getBoundingClientRect()?.top;
      const bookingTop = bookingSection?.getBoundingClientRect()?.top;
      const windowHeight = window.innerHeight;

      // Show when rooms section has scrolled into view (top < 80% of viewport)
      // Hide when booking section is near the top of viewport
      const pastRooms = roomsTop < windowHeight * 0.8;
      const reachedBooking = bookingTop < windowHeight * 0.6;

      setVisible(pastRooms && !reachedBooking);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // run once on mount
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToBooking = () => {
    const bookingSection = document.getElementById('booking');
    if (bookingSection) {
      bookingSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const bottomOffset =
    'calc(1.25rem + var(--cookie-banner-offset, 0px) + env(safe-area-inset-bottom, 0px))';

  return (
    <div
      className="fixed left-1/2 z-[490] transition-all duration-500 max-w-[min(100%,calc(100vw-9rem))] sm:max-w-none"
      style={{
        bottom: bottomOffset,
        transform: visible
          ? 'translateX(-50%) translateY(0)'
          : 'translateX(-50%) translateY(80px)',
        opacity: visible ? 1 : 0,
        pointerEvents: visible ? 'auto' : 'none',
      }}
    >
      <button
        onClick={scrollToBooking}
        className="flex items-center gap-2 px-6 py-3 rounded-full shadow-2xl font-semibold text-sm sm:text-base transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(139,105,20,0.45)] active:scale-95"
        style={{
          background: 'linear-gradient(135deg, #8B6914, #C9A84C)',
          color: 'white',
          letterSpacing: '0.02em',
        }}
        aria-label="Đặt phòng ngay"
      >
        {/* Calendar icon */}
        <svg width="18" height="18" viewBox="0 0 24 24" fill="white" aria-hidden="true">
          <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z"/>
        </svg>
        Đặt phòng ngay
      </button>
    </div>
  );
}

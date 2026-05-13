'use client';

import React, { useState, useEffect } from 'react';

export default function FloatingButtons() {
  const [show, setShow] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShow(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const bottomOffset =
    'calc(1.25rem + var(--cookie-banner-offset, 0px) + env(safe-area-inset-bottom, 0px))';

  return (
    <div
      className="fixed right-3 sm:right-4 z-[500] flex flex-col gap-2.5 sm:gap-3 transition-all duration-700"
      style={{
        bottom: bottomOffset,
        opacity: show ? 1 : 0,
        transform: show ? 'translateY(0)' : 'translateY(20px)',
      }}
    >
      {/* Back to Top */}
      <button
        onClick={scrollToTop}
        className="relative group transition-all duration-300 flex items-center justify-center rounded-full shadow-lg"
        style={{
          background: 'linear-gradient(135deg, #6B7280, #9CA3AF)',
          opacity: showBackToTop ? 1 : 0,
          pointerEvents: showBackToTop ? 'auto' : 'none',
          transform: showBackToTop ? 'scale(1)' : 'scale(0.8)',
          width: '48px',
          height: '48px',
        }}
        aria-label="Lên đầu trang"
        title="Lên đầu trang"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
          <path d="M7.41 15.41L12 10.83l4.59 4.58L18 14l-6-6-6 6 1.41 1.41z"/>
        </svg>
        {/* Tooltip - desktop only */}
        <span
          className="absolute right-14 whitespace-nowrap text-xs font-semibold px-3 py-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none hidden sm:block"
          style={{ background: '#6B7280', color: 'white' }}
        >
          Lên đầu trang
        </span>
      </button>

      {/* Zalo */}
      <a
        href="https://zalo.me/0868709349"
        target="_blank"
        rel="noopener noreferrer"
        className="relative group flex items-center justify-center rounded-full shadow-lg transition-all duration-300 hover:-translate-y-1 active:scale-95"
        style={{ background: '#0068FF', width: '48px', height: '48px' }}
        aria-label="Chat Zalo - Hoàng Vy Hotel"
        title="Chat Zalo"
      >
        {/* Pulse ring */}
        <span
          className="absolute inset-0 rounded-full animate-pulse-ring"
          style={{ background: '#0068FF', opacity: 0.4 }}
        />
        <svg width="22" height="22" viewBox="0 0 48 48" fill="none">
          <circle cx="24" cy="24" r="24" fill="#0068FF"/>
          <text x="50%" y="55%" textAnchor="middle" dominantBaseline="middle" fill="white" fontSize="18" fontWeight="bold">Z</text>
        </svg>
        {/* Tooltip - desktop only */}
        <span
          className="absolute right-14 whitespace-nowrap text-xs font-semibold px-3 py-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none hidden sm:block"
          style={{ background: '#0068FF', color: 'white' }}
        >
          Chat Zalo
        </span>
      </a>

      {/* Messenger */}
      <a
        href="https://m.me/100086543192676"
        target="_blank"
        rel="noopener noreferrer"
        className="relative group flex items-center justify-center rounded-full shadow-lg transition-all duration-300 hover:-translate-y-1 active:scale-95"
        style={{ background: '#0084FF', width: '48px', height: '48px' }}
        aria-label="Nhắn Messenger - Hoàng Vy Hotel"
        title="Nhắn Messenger"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
          <path d="M12 2C6.477 2 2 6.145 2 11.243c0 2.908 1.437 5.504 3.687 7.193V22l3.37-1.853c.9.25 1.854.386 2.843.386 5.523 0 10-4.145 10-9.243C22 6.145 17.523 2 12 2zm1.1 12.443l-2.55-2.72-4.978 2.72 5.473-5.81 2.612 2.72 4.915-2.72-5.472 5.81z"/>
        </svg>
        {/* Tooltip - desktop only */}
        <span
          className="absolute right-14 whitespace-nowrap text-xs font-semibold px-3 py-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none hidden sm:block"
          style={{ background: '#0084FF', color: 'white' }}
        >
          Messenger
        </span>
      </a>

      {/* Call button */}
      <a
        href="tel:0868709349"
        className="relative group flex items-center justify-center rounded-full shadow-lg transition-all duration-300 hover:-translate-y-1 active:scale-95"
        style={{ background: 'linear-gradient(135deg, #8B6914, #C9A84C)', width: '48px', height: '48px' }}
        aria-label="Gọi điện - Hoàng Vy Hotel 0868 709 349"
        title="Gọi ngay"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
          <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
        </svg>
        {/* Tooltip - desktop only */}
        <span
          className="absolute right-14 whitespace-nowrap text-xs font-semibold px-3 py-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none hidden sm:block"
          style={{ background: 'var(--primary)', color: 'white' }}
        >
          0868 709 349
        </span>
      </a>
    </div>
  );
}
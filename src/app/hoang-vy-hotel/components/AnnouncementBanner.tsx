'use client';

import React, { useState } from 'react';

export default function AnnouncementBanner() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div
      className="relative z-50 flex items-center justify-center gap-3 px-4 py-2.5 text-sm font-semibold text-center"
      style={{
        background: 'linear-gradient(135deg, #8B6914, #C9A84C)',
        color: 'white',
        minHeight: '44px',
      }}
      role="banner"
      aria-label="Thông báo ưu đãi"
    >
      <span className="flex-1 text-center leading-snug">
        {/* Short text on mobile */}
        <span className="sm:hidden">🎉 Đặt trực tiếp – Giảm 10%!</span>
        {/* Full text on sm+ */}
        <span className="hidden sm:inline">🎉 Đặt trực tiếp hôm nay – Giảm 10% &amp; tặng nước welcome!</span>
      </span>
      <button
        onClick={() => setDismissed(true)}
        className="flex-shrink-0 flex items-center justify-center w-6 h-6 rounded-full transition-all duration-200 hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/50"
        aria-label="Đóng thông báo"
        style={{ color: 'rgba(255,255,255,0.85)' }}
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  );
}

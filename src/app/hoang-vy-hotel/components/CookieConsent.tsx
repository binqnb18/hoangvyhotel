'use client';

import React, { useState, useEffect, useRef, useLayoutEffect } from 'react';

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const bannerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const consent = localStorage.getItem('cookie_consent');
    if (!consent) {
      const timer = setTimeout(() => setVisible(true), 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  useLayoutEffect(() => {
    const root = document.documentElement;
    if (!visible) {
      root.style.setProperty('--cookie-banner-offset', '0px');
      return;
    }
    const el = bannerRef.current;
    if (!el) return;
    const sync = () => {
      const h = Math.ceil(el.getBoundingClientRect().height);
      root.style.setProperty('--cookie-banner-offset', `${h}px`);
    };
    sync();
    const ro = new ResizeObserver(sync);
    ro.observe(el);
    return () => {
      ro.disconnect();
      root.style.setProperty('--cookie-banner-offset', '0px');
    };
  }, [visible]);

  const handleAccept = () => {
    localStorage.setItem('cookie_consent', 'accepted');
    setVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem('cookie_consent', 'declined');
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      ref={bannerRef}
      className="fixed bottom-0 left-0 right-0 z-[600] p-4 md:p-5 pb-[max(1rem,env(safe-area-inset-bottom))]"
      role="dialog"
      aria-label="Cookie consent"
      aria-live="polite"
    >
      <div className="max-w-4xl mx-auto bg-white border border-gray-200 rounded-2xl shadow-2xl px-5 py-4 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        {/* Cookie icon */}
        <div className="flex-shrink-0 text-2xl" aria-hidden="true">🍪</div>

        {/* Text */}
        <div className="flex-1 text-sm text-gray-700 leading-relaxed">
          <span className="font-semibold text-gray-900">Chúng tôi sử dụng cookie</span> để cải thiện trải nghiệm của bạn và phân tích lưu lượng truy cập. Bằng cách tiếp tục, bạn đồng ý với{' '}
          <span className="text-amber-700 font-medium">chính sách cookie</span> của chúng tôi.
        </div>

        {/* Buttons */}
        <div className="flex gap-2 flex-shrink-0 w-full sm:w-auto">
          <button
            onClick={handleDecline}
            className="flex-1 sm:flex-none px-4 py-2 text-sm font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors duration-200"
            aria-label="Từ chối cookie"
          >
            Từ chối
          </button>
          <button
            onClick={handleAccept}
            className="flex-1 sm:flex-none px-5 py-2 text-sm font-semibold text-white rounded-xl transition-colors duration-200"
            style={{ background: 'linear-gradient(135deg, #8B6914, #C9A84C)' }}
            aria-label="Chấp nhận cookie"
          >
            Chấp nhận
          </button>
        </div>
      </div>
    </div>
  );
}

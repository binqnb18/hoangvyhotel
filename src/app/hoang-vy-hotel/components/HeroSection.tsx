'use client';

import React, { useEffect, useState } from 'react';
import AppImage from '@/components/ui/AppImage';
import { getBlurDataURL } from '@/lib/blurDataURLs';

const stackedPhotos = [
  {
    src: '/assets/images/phong_doi-1774159293332.jpg',
    alt: 'Phòng đôi tại Hoàng Vy Hotel Quy Nhơn với giường đôi rộng rãi và nội thất hiện đại',
    rotate: '-7deg',
    zIndex: 1,
    translateX: '-54%',
    translateY: '12%',
  },
  {
    src: '/assets/images/mat-tien-1774158540462.jpg',
    alt: 'Mặt tiền khách sạn Hoàng Vy Quy Nhơn – tòa nhà hiện đại 5 tầng tại trung tâm thành phố',
    rotate: '0deg',
    zIndex: 3,
    translateX: '0%',
    translateY: '0%',
  },
  {
    src: '/assets/images/phong-don-1774158997235.jpg',
    alt: 'Phòng đơn tại Hoàng Vy Hotel Quy Nhơn sạch sẽ thoáng mát với view thành phố',
    rotate: '7deg',
    zIndex: 1,
    translateX: '54%',
    translateY: '12%',
  },
];

export default function HeroSection() {
  const [cardsVisible, setCardsVisible] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setCardsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const scrollToBooking = () => {
    const el = document.getElementById('booking');
    if (el) el?.scrollIntoView({ behavior: 'smooth' });
  };
  const scrollToRooms = () => {
    const el = document.getElementById('rooms');
    if (el) el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      className="relative overflow-hidden min-h-hero-viewport"
      style={{ background: '#1A1208' }}
      aria-label="Hero – Hoàng Vy Hotel Quy Nhơn"
    >
      {/* Float keyframe animation for middle card */}
      <style>{`
        @keyframes gentleFloat {
          0%, 100% { transform: translateX(0%) translateY(0%) rotate(0deg); }
          50% { transform: translateX(0%) translateY(-10px) rotate(0deg); }
        }
        .card-float {
          animation: gentleFloat 3.5s ease-in-out infinite;
        }
      `}</style>

      {/* Subtle grid texture */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(201,168,76,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.06) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      {/* ── Main two-column layout ── */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 flex flex-col lg:flex-row items-center justify-between gap-12 pt-28 pb-16 md:pt-32 md:pb-20 min-h-hero-viewport">

        {/* ── LEFT: Text content ── */}
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left flex-1 max-w-xl">
          {/* Badge tagline */}
          <div className="mb-6">
            <span
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium border"
              style={{
                background: 'rgba(201,168,76,0.12)',
                borderColor: 'rgba(201,168,76,0.35)',
                color: '#C9A84C',
                backdropFilter: 'blur(6px)',
              }}
            >
              <span
                className="w-2 h-2 rounded-full flex-shrink-0"
                style={{ background: '#c9a84c' }}
              />
              Khách sạn gần biển · Trung tâm Quy Nhơn · Giá hợp lý
            </span>
          </div>

          {/* H1 */}
          <h1
            className="font-display leading-tight mb-5"
            style={{ fontSize: 'clamp(1.9rem, 4vw, 3.4rem)' }}
          >
            <span className="font-bold" style={{ color: '#F5EDD8' }}>
              Hoàng Vy Hotel Quy Nhơn –{' '}
            </span>
            <span
              className="italic font-bold"
              style={{ color: '#C9A84C' }}
            >
              Khách Sạn Gần Biển Trung Tâm, Giá Từ 250k
            </span>
          </h1>

          {/* Subheadline */}
          <p
            className="text-base md:text-lg leading-relaxed mb-8"
            style={{ color: '#B8A898' }}
          >
            Ngay trung tâm thành phố Quy Nhơn, chỉ vài phút đi bộ ra biển. Phòng
            sạch sẽ, thoáng mát từ 250.000đ/đêm. Free WiFi, đỗ xe miễn phí, thang
            máy hiện đại. Đặt trực tiếp nhận giá tốt nhất và xác nhận nhanh chóng.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row items-center lg:items-start gap-4 mb-8">
            <button
              onClick={scrollToBooking}
              className="flex items-center gap-2 px-8 py-4 rounded-full text-base font-semibold text-white transition-all duration-300 hover:opacity-90 hover:scale-105"
              style={{ background: 'linear-gradient(135deg, #8B6914, #C9A84C)' }}
            >
              Đặt Phòng Ngay <span>→</span>
            </button>
            <button
              onClick={scrollToRooms}
              className="flex items-center gap-2 px-8 py-4 rounded-full text-base font-semibold transition-all duration-300"
              style={{
                background: 'transparent',
                border: '1.5px solid rgba(201,168,76,0.5)',
                color: '#C9A84C',
              }}
            >
              Khám Phá Phòng <span>∨</span>
            </button>
            {/* Price anchor badge */}
            <div
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold border"
              style={{
                background: 'rgba(201,168,76,0.12)',
                borderColor: 'rgba(201,168,76,0.35)',
                color: '#C9A84C',
              }}
            >
              🏷️ Từ 250.000đ/đêm
            </div>
          </div>

          {/* Social proof */}
          <div className="flex items-center justify-center lg:justify-start gap-2 mb-6">
            <span className="text-base font-semibold" style={{ color: '#C9A84C' }}>★ 4.8</span>
            <span className="text-sm" style={{ color: '#B8A898', opacity: 0.6 }}>·</span>
            <span className="text-sm font-medium" style={{ color: '#B8A898' }}>500+ khách hài lòng</span>
          </div>

          {/* Trust badges – inline row */}
          <div className="flex flex-wrap justify-center lg:justify-start gap-3">
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border"
              style={{
                background: 'rgba(255,255,255,0.06)',
                borderColor: 'rgba(201,168,76,0.25)',
                color: '#D4C5A9',
                backdropFilter: 'blur(6px)',
                boxShadow: '0 2px 12px rgba(0,0,0,0.2)',
              }}
            >
              <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: '#4ade80' }} />
              Còn phòng hôm nay
            </div>
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border"
              style={{
                background: 'rgba(255,255,255,0.06)',
                borderColor: 'rgba(201,168,76,0.25)',
                color: '#D4C5A9',
                backdropFilter: 'blur(6px)',
                boxShadow: '0 2px 12px rgba(0,0,0,0.2)',
              }}
            >
              <span style={{ color: '#c9a84c' }}>☆</span>
              Đánh giá cao từ khách hàng
            </div>
          </div>
        </div>

        {/* ── RIGHT: 3 stacked tilted photos ── */}
        <div className="flex-1 flex justify-center items-center w-full max-w-lg lg:max-w-none">
          <div
            className="relative"
            style={{ width: 'clamp(280px, 45vw, 480px)', height: 'clamp(320px, 50vw, 520px)' }}
          >
            {stackedPhotos?.map((photo, i) => {
              const isMiddle = i === 1;
              const isHovered = hoveredIndex === i;

              // Base transform (position + tilt)
              const baseTransform = `translateX(${photo?.translateX}) translateY(${photo?.translateY}) rotate(${photo?.rotate})`;

              // Hover lift: override translateY by subtracting 8px
              const hoverTranslateY = `calc(${photo?.translateY} - 8px)`;
              const hoverTransform = `translateX(${photo?.translateX}) translateY(${hoverTranslateY}) rotate(${photo?.rotate})`;

              return (
                <div
                  key={i}
                  className={`absolute rounded-2xl overflow-hidden ${isMiddle && !isHovered ? 'card-float' : ''}`}
                  onMouseEnter={() => setHoveredIndex(i)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  style={{
                    width: 'clamp(160px, 26vw, 260px)',
                    height: 'clamp(210px, 34vw, 340px)',
                    transform: isHovered ? hoverTransform : (isMiddle ? undefined : baseTransform),
                    zIndex: isHovered ? 10 : photo?.zIndex,
                    border: '4px solid white',
                    top: '50%',
                    left: '50%',
                    marginTop: 'calc(clamp(210px, 34vw, 340px) / -2)',
                    marginLeft: 'calc(clamp(160px, 26vw, 260px) / -2)',
                    // Fade + slide in animation
                    opacity: cardsVisible ? 1 : 0,
                    translate: cardsVisible ? '0 0' : '0 40px',
                    transition: `opacity 0.6s ease ${i * 150}ms, translate 0.6s ease ${i * 150}ms, transform 0.35s ease, box-shadow 0.35s ease`,
                    boxShadow: isHovered
                      ? '0 24px 48px rgba(0,0,0,0.35), 0 8px 16px rgba(0,0,0,0.2)'
                      : '0 10px 30px rgba(0,0,0,0.18)',
                    cursor: 'pointer',
                  }}
                >
                  <AppImage
                    src={photo?.src}
                    alt={photo?.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 50vw, 26vw"
                    placeholder="blur"
                    blurDataURL={getBlurDataURL(photo?.src)}
                    priority={i === 1}
                  />
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-[max(1.5rem,env(safe-area-inset-bottom))] left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 scroll-bounce">
        <span className="text-xs font-medium tracking-widest uppercase" style={{ color: '#7A5C1E', opacity: 0.7 }}>Cuộn xuống</span>
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ color: '#7A5C1E' }}
        >
          <path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>

    </section>
  );
}
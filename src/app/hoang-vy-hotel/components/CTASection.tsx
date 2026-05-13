'use client';

import React from 'react';

export default function CTASection() {
  const scrollToBooking = () => {
    const el = document.getElementById('booking');
    if (el) el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      className="relative overflow-hidden"
      style={{ background: '#1A1208' }}
      aria-label="Đặt phòng ngay – Hoàng Vy Hotel"
    >
      {/* Subtle radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(201,168,76,0.08) 0%, transparent 70%)',
        }}
      />
      {/* Grid texture */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(201,168,76,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.05) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-6 py-20 md:py-28 text-center">
        {/* Eyebrow */}
        <div className="mb-6 flex justify-center">
          <span
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium border"
            style={{
              background: 'rgba(201,168,76,0.1)',
              borderColor: 'rgba(201,168,76,0.3)',
              color: '#C9A84C',
            }}
          >
            <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: '#4ade80' }} />
            Còn phòng hôm nay — Xác nhận nhanh trong 5 phút
          </span>
        </div>

        {/* Heading */}
        <h2
          className="font-display font-bold leading-tight mb-5"
          style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', color: '#F5EDD8' }}
        >
          Sẵn sàng trải nghiệm{' '}
          <span className="italic" style={{ color: '#C9A84C' }}>
            Hoàng Vy Hotel?
          </span>
        </h2>

        {/* Subtext */}
        <p
          className="text-base md:text-lg leading-relaxed mb-10 max-w-2xl mx-auto"
          style={{ color: '#B8A898' }}
        >
          Đặt trực tiếp để nhận giá tốt nhất — không qua trung gian, không phụ phí ẩn.
          Phòng sạch sẽ, WiFi miễn phí, đỗ xe miễn phí, ngay trung tâm Quy Nhơn.
        </p>

        {/* CTA Button */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
          <button
            onClick={scrollToBooking}
            className="inline-flex items-center gap-3 px-10 py-5 rounded-full text-lg font-bold text-white transition-all duration-300 hover:opacity-90 hover:scale-105"
            style={{
              background: 'linear-gradient(135deg, #8B6914, #C9A84C)',
              boxShadow: '0 8px 32px rgba(201,168,76,0.35)',
            }}
          >
            Đặt Phòng Ngay
            <span className="text-xl">→</span>
          </button>
          <a
            href="tel:0868709349"
            className="inline-flex items-center gap-2 px-8 py-5 rounded-full text-base font-semibold transition-all duration-300"
            style={{
              border: '1.5px solid rgba(201,168,76,0.4)',
              color: '#C9A84C',
            }}
          >
            📞 Gọi ngay: 0868 709 349
          </a>
        </div>

        {/* Trust row */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-sm" style={{ color: '#7A6B5A' }}>
          <span className="flex items-center gap-1.5">
            <span style={{ color: '#C9A84C' }}>★</span>
            <span style={{ color: '#B8A898' }}>4.8 / 5 đánh giá</span>
          </span>
          <span style={{ color: '#3D3020' }}>·</span>
          <span style={{ color: '#B8A898' }}>500+ khách hài lòng</span>
          <span style={{ color: '#3D3020' }}>·</span>
          <span style={{ color: '#B8A898' }}>Từ 250.000đ/đêm</span>
          <span style={{ color: '#3D3020' }}>·</span>
          <span style={{ color: '#B8A898' }}>Giá tốt nhất khi đặt trực tiếp</span>
        </div>
      </div>
    </section>
  );
}

'use client';

import React, { useEffect, useRef, useState } from 'react';

type TabType = 'overnight' | 'hourly';

const pricingData = {
  overnight: [
    {
      id: 1,
      name: 'Phòng Đơn',
      subtitle: 'Superior',
      price: '250.000đ',
      unit: '/đêm',
      roomNums: '102, 202, 302, 402',
      features: ['1 giường đơn', 'Điều hòa', 'Tivi', 'WiFi miễn phí', 'Tủ lạnh mini', 'Nước nóng', 'Khăn tắm, dầu gội, xà phòng'],
      popular: false,
      icon: '🛏️',
    },
    {
      id: 2,
      name: 'Phòng Đôi Nhỏ',
      subtitle: 'Double Twin Bed',
      price: '350.000đ',
      unit: '/đêm',
      roomNums: '101, 201, 301, 401, 501',
      features: ['2 giường đơn', 'Điều hòa', 'Tivi', 'WiFi miễn phí', 'Tủ lạnh mini', 'Nước nóng'],
      popular: true,
      icon: '🛏️🛏️',
    },
    {
      id: 3,
      name: 'Phòng Đôi Lớn',
      subtitle: 'Double King Bed',
      price: '400.000đ',
      unit: '/đêm',
      roomNums: '103, 203, 303, 403, 502',
      features: ['1 giường king size', 'Điều hòa', 'Tivi', 'WiFi miễn phí', 'Tủ lạnh mini', 'Nước nóng'],
      popular: false,
      icon: '👑',
    },
  ],
  hourly: [
    {
      id: 1,
      name: 'Phòng Đơn',
      subtitle: 'Superior',
      price: '130.000đ',
      unit: '/2 giờ',
      roomNums: '102, 202, 302, 402',
      features: ['1 giường đơn', 'Điều hòa', 'Tivi', 'WiFi miễn phí', 'Tủ lạnh mini', 'Nước nóng'],
      popular: false,
      icon: '🛏️',
    },
    {
      id: 2,
      name: 'Phòng Đôi Nhỏ',
      subtitle: 'Double Twin Bed',
      price: '160.000đ',
      unit: '/2 giờ',
      roomNums: '101, 201, 301, 401, 501',
      features: ['2 giường đơn', 'Điều hòa', 'Tivi', 'WiFi miễn phí', 'Tủ lạnh mini', 'Nước nóng'],
      popular: true,
      icon: '🛏️🛏️',
    },
    {
      id: 3,
      name: 'Phòng Đôi Lớn',
      subtitle: 'Double King Bed',
      price: '200.000đ',
      unit: '/2 giờ',
      roomNums: '103, 203, 303, 403, 502',
      features: ['1 giường king size', 'Điều hòa', 'Tivi', 'WiFi miễn phí', 'Tủ lạnh mini', 'Nước nóng'],
      popular: false,
      icon: '👑',
    },
  ],
};

export default function PricingSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [activeTab, setActiveTab] = useState<TabType>('overnight');

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const scrollToBooking = () => {
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
  };

  const rooms = pricingData[activeTab];

  return (
    <section
      ref={sectionRef}
      id="pricing"
      className="section-padding below-fold"
      style={{ background: 'var(--bg-cream)' }}
    >
      <div className="max-w-content mx-auto">
        {/* Header */}
        <div className={`text-center mb-10 reveal-up ${visible ? 'active' : ''}`}>
          <span
            className="inline-block text-xs font-semibold tracking-[0.3em] uppercase mb-4"
            style={{ color: 'var(--primary)' }}
          >
            04 / Bảng giá
          </span>
          <h2
            className="font-display font-light text-display mb-4"
            style={{ color: 'var(--foreground)' }}
          >
            Bảng Giá Phòng –
            <span className="italic" style={{ color: 'var(--primary)' }}> Cập Nhật 2026</span>
          </h2>
          <p className="text-sm max-w-lg mx-auto leading-relaxed" style={{ color: 'var(--muted)' }}>
            Giá phòng hợp lý tại trung tâm Quy Nhơn. Giá đã bao gồm VAT, phòng sạch sẽ, giường êm ái.
          </p>
        </div>

        {/* Promo Banner */}
        <div
          className={`rounded-2xl p-4 md:p-5 mb-8 flex flex-col sm:flex-row items-center justify-between gap-3 reveal-up ${visible ? 'active' : ''} delay-100`}
          style={{
            background: 'linear-gradient(135deg, rgba(139,105,20,0.12), rgba(201,168,76,0.08))',
            border: '1px solid rgba(139,105,20,0.25)',
          }}
        >
          <div className="flex items-center gap-3">
            <span className="text-2xl">🎁</span>
            <div>
              <p className="font-semibold text-sm" style={{ color: 'var(--primary-dark)' }}>
                Ưu đãi đặt trực tiếp
              </p>
              <p className="text-xs" style={{ color: 'var(--muted)' }}>
                Đặt trực tiếp giảm 10% hoặc tặng nước uống welcome!
              </p>
            </div>
          </div>
          <button
            onClick={scrollToBooking}
            className="btn-primary px-5 py-2 rounded-full text-sm font-semibold text-white whitespace-nowrap"
          >
            <span>Đặt ngay</span>
          </button>
        </div>

        {/* Tabs */}
        <div className={`flex justify-center mb-10 reveal-up ${visible ? 'active' : ''} delay-200`}>
          <div
            className="inline-flex rounded-full p-1"
            style={{ background: 'var(--sand)' }}
          >
            <button
              onClick={() => setActiveTab('overnight')}
              className={`px-4 sm:px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                activeTab === 'overnight' ? 'text-white shadow-gold' : ''
              }`}
              style={{
                background: activeTab === 'overnight' ? 'linear-gradient(135deg, #8B6914, #C9A84C)' : 'transparent',
                color: activeTab === 'overnight' ? 'white' : 'var(--muted)',
                minHeight: '44px',
              }}
            >
              🌙 Qua đêm
            </button>
            <button
              onClick={() => setActiveTab('hourly')}
              className={`px-4 sm:px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                activeTab === 'hourly' ? 'text-white shadow-gold' : ''
              }`}
              style={{
                background: activeTab === 'hourly' ? 'linear-gradient(135deg, #8B6914, #C9A84C)' : 'transparent',
                color: activeTab === 'hourly' ? 'white' : 'var(--muted)',
                minHeight: '44px',
              }}
            >
              ⏰ Nghỉ giờ
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {rooms.map((room, i) => (
            <div
              key={room.id}
              className={`pricing-card reveal-up ${visible ? 'active' : ''} ${room.popular ? 'featured' : ''}`}
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              {/* Card Header */}
              <div
                className="p-6 border-b"
                style={{
                  borderColor: room.popular ? 'rgba(139,105,20,0.2)' : 'var(--border)',
                  background: room.popular ? 'linear-gradient(135deg, rgba(139,105,20,0.06), rgba(201,168,76,0.04))' : 'transparent',
                }}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-2xl">{room.icon}</span>
                  {room.popular && (
                    <span className="popular-badge">Phổ biến nhất</span>
                  )}
                </div>
                <h3
                  className="font-display text-xl font-medium mb-0.5"
                  style={{ color: 'var(--foreground)' }}
                >
                  {room.name}
                </h3>
                <p className="text-xs tracking-wider uppercase mb-4" style={{ color: 'var(--primary)' }}>
                  {room.subtitle}
                </p>
                <div className="flex items-baseline gap-1">
                  <span
                    className="font-display text-3xl font-medium"
                    style={{ color: room.popular ? 'var(--primary)' : 'var(--foreground)' }}
                  >
                    {room.price}
                  </span>
                  <span className="text-sm" style={{ color: 'var(--muted)' }}>{room.unit}</span>
                </div>
              </div>

              {/* Features */}
              <div className="p-6">
                <ul className="space-y-2 mb-5">
                  {room.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm" style={{ color: 'var(--foreground)' }}>
                      <span style={{ color: 'var(--primary)' }}>✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <p className="text-xs mb-5" style={{ color: 'var(--muted)' }}>
                  Phòng số: {room.roomNums}
                </p>
                <button
                  onClick={scrollToBooking}
                  className={`w-full py-3 rounded-xl text-sm font-semibold transition-all duration-300 flex items-center justify-center gap-1.5 ${
                    room.popular ? 'btn-primary text-white' : ''
                  }`}
                  style={
                    !room.popular
                      ? {
                          border: '1.5px solid var(--primary)',
                          color: 'var(--primary)',
                          background: 'transparent',
                        }
                      : {}
                  }
                  onMouseEnter={(e) => {
                    if (!room.popular) {
                      (e.currentTarget as HTMLButtonElement).style.background = 'var(--sand)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!room.popular) {
                      (e.currentTarget as HTMLButtonElement).style.background = 'transparent';
                    }
                  }}
                >
                  <span>Đặt phòng ngay</span>
                  <span>→</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* VAT note */}
        <p className={`text-center text-xs mt-6 reveal-up ${visible ? 'active' : ''} delay-400`} style={{ color: 'var(--muted)' }}>
          * Giá đã bao gồm VAT. Hủy miễn phí trước 48 giờ. Không đặt cọc khi đặt trực tiếp.
        </p>
      </div>
    </section>
  );
}
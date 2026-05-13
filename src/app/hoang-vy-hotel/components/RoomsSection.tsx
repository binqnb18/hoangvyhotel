'use client';

import React, { useEffect, useRef, useState } from 'react';
import AppImage from '@/components/ui/AppImage';
import { getBlurDataURL } from '@/lib/blurDataURLs';

type TabType = 'overnight' | 'hourly';

interface RoomData {
  id: number;
  name: string;
  subtitle: string;
  image: string;
  alt: string;
  roomNums: string;
  features: string[];
  badge: string | null;
  overnight: { price: string; unit: string };
  hourly: { price: string; unit: string };
}

const rooms: RoomData[] = [
  {
    id: 1,
    name: 'Phòng Đơn',
    subtitle: 'Superior',
    image: '/assets/images/phong-don-1774158997235.jpg',
    alt: 'Phòng đơn Superior sạch sẽ thoáng mát với giường đơn êm ái và điều hòa tại Hoàng Vy Hotel',
    roomNums: '102, 202, 302, 402',
    features: ['1 giường đơn', 'Điều hòa', 'Tivi', 'WiFi miễn phí', 'Tủ lạnh mini', 'Nước nóng'],
    badge: null,
    overnight: { price: '250.000đ', unit: '/đêm' },
    hourly: { price: '130.000đ', unit: '/2 giờ' },
  },
  {
    id: 2,
    name: 'Phòng Đôi Nhỏ',
    subtitle: 'Double Twin Bed',
    image: '/assets/images/phong_doi-1774159293332.jpg',
    alt: 'Phòng đôi nhỏ với 2 giường đơn thoáng mát view đẹp tại khách sạn Hoàng Vy Quy Nhơn',
    roomNums: '101, 201, 301, 401, 501',
    features: ['2 giường đơn', 'Điều hòa', 'Tivi', 'WiFi miễn phí', 'Tủ lạnh mini', 'Nước nóng'],
    badge: 'Phổ biến nhất',
    overnight: { price: '350.000đ', unit: '/đêm' },
    hourly: { price: '160.000đ', unit: '/2 giờ' },
  },
  {
    id: 3,
    name: 'Phòng Đôi Lớn',
    subtitle: 'Double King Bed',
    image: '/assets/images/z7608273685362_76f45ce1a070fa38d9a15e7c2bc22bd3-1774159434554.jpg',
    alt: 'Phòng đôi lớn king size rộng rãi sang trọng với nội thất hiện đại tại Hoàng Vy Hotel Quy Nhơn',
    roomNums: '103, 203, 303, 403, 502',
    features: ['1 giường king size', 'Điều hòa', 'Tivi', 'WiFi miễn phí', 'Tủ lạnh mini', 'Nước nóng'],
    badge: null,
    overnight: { price: '400.000đ', unit: '/đêm' },
    hourly: { price: '200.000đ', unit: '/2 giờ' },
  },
];

export default function RoomsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [activeTab, setActiveTab] = useState<TabType>('overnight');
  const [imgLoaded, setImgLoaded] = useState<boolean[]>([false, false, false]);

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

  return (
    <section
      ref={sectionRef}
      id="rooms"
      className="section-padding below-fold"
      style={{ background: 'var(--bg-cream)' }}
    >
      <div className="max-w-content mx-auto">
        {/* Header */}
        <div className={`text-center mb-6 reveal-up ${visible ? 'active' : ''}`}>
          <span
            className="inline-block text-xs font-semibold tracking-[0.3em] uppercase mb-4"
            style={{ color: 'var(--primary)' }}
          >
            02 / Phòng nghỉ &amp; Bảng giá
          </span>
          <h2
            className="font-display font-light text-display mb-4"
            style={{ color: 'var(--foreground)' }}
          >
            Phòng sạch sẽ, thoáng đãng
            <br />
            <span className="italic" style={{ color: 'var(--primary)' }}>
              Gần biển Quy Nhơn
            </span>
          </h2>
          <p className="text-base max-w-2xl mx-auto leading-relaxed" style={{ color: 'var(--muted)' }}>
            Mỗi phòng được trang bị giường êm ái, chăn ga sạch sẽ, điều hòa, tủ lạnh mini, tivi, nước nóng,
            WiFi miễn phí và khăn tắm đầy đủ.
          </p>
        </div>

        {/* Promo Banner */}
        <div
          className={`rounded-2xl p-4 md:p-5 mb-8 flex flex-col sm:flex-row items-center justify-between gap-3 reveal-up ${visible ? 'active' : ''}`}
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
            Đặt ngay
          </button>
        </div>

        {/* Tab Switcher */}
        <div className={`flex justify-center mb-10 reveal-up ${visible ? 'active' : ''}`}>
          <div className="inline-flex rounded-full p-1" style={{ background: 'var(--sand)' }}>
            <button
              onClick={() => setActiveTab('overnight')}
              className="px-4 sm:px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300"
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
              className="px-4 sm:px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300"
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

        {/* Room Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {rooms.map((room, i) => {
            const pricing = activeTab === 'overnight' ? room.overnight : room.hourly;
            const isPopular = room.badge === 'Phổ biến nhất';
            return (
              <div
                key={room.id}
                className={`room-card spotlight-card rounded-2xl overflow-hidden bg-white border reveal-up ${visible ? 'active' : ''} ${isPopular ? 'featured' : ''}`}
                style={{
                  borderColor: isPopular ? 'rgba(139,105,20,0.35)' : 'var(--border)',
                  transitionDelay: `${i * 100}ms`,
                  boxShadow: 'var(--shadow-card)',
                }}
              >
                {/* Image */}
                <div className="relative overflow-hidden" style={{ height: '220px' }}>
                  {!imgLoaded[i] && <div className="absolute inset-0 skeleton" />}
                  <AppImage
                    src={room.image}
                    alt={room.alt}
                    fill
                    className="object-cover transition-transform duration-700 hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                    placeholder="blur"
                    blurDataURL={getBlurDataURL(room.image)}
                    onLoad={() => {
                      const next = [...imgLoaded];
                      next[i] = true;
                      setImgLoaded(next);
                    }}
                  />
                  {room.badge && (
                    <div className="absolute top-4 left-4 z-10">
                      <span className="popular-badge">{room.badge}</span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-5">
                  {/* Room name */}
                  <div className="mb-3">
                    <h3
                      className="font-display text-xl font-medium mb-0.5"
                      style={{ color: 'var(--foreground)' }}
                    >
                      {room.name}
                    </h3>
                    <p className="text-xs tracking-wider uppercase" style={{ color: 'var(--primary)' }}>
                      {room.subtitle}
                    </p>
                  </div>

                  {/* Amenities */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {room.features.map((f) => (
                      <span
                        key={f}
                        className="text-xs px-2 py-1 rounded-md"
                        style={{ background: 'var(--sand)', color: 'var(--foreground)' }}
                      >
                        {f}
                      </span>
                    ))}
                  </div>

                  {/* Price */}
                  <div
                    className="flex items-baseline gap-1 mb-1 px-3 py-2 rounded-xl"
                    style={{
                      background: isPopular
                        ? 'linear-gradient(135deg, rgba(139,105,20,0.08), rgba(201,168,76,0.05))'
                        : 'var(--sand)',
                    }}
                  >
                    <span
                      className="font-display text-2xl font-medium"
                      style={{ color: isPopular ? 'var(--primary)' : 'var(--foreground)' }}
                    >
                      {pricing.price}
                    </span>
                    <span className="text-xs" style={{ color: 'var(--muted)' }}>
                      {pricing.unit}
                    </span>
                  </div>

                  {/* Savings comparison — only for Phòng Đôi Nhỏ */}
                  {isPopular && (
                    <p className="text-xs font-semibold mb-1 px-1 flex items-center gap-1" style={{ color: '#16a34a' }}>
                      <span>💰</span>
                      <span>Tiết kiệm hơn 50k so với Phòng Đôi Lớn</span>
                    </p>
                  )}

                  {/* Room numbers */}
                  <p className="text-xs mb-4 px-1 flex items-center gap-1" style={{ color: 'var(--muted)' }}>
                    <span>🔑</span>
                    <span>Phòng số: <span className="font-semibold" style={{ color: 'var(--foreground)' }}>{room.roomNums}</span></span>
                  </p>

                  {/* Book button */}
                  <button
                    onClick={scrollToBooking}
                    className="btn-primary w-full py-2.5 rounded-xl text-sm font-semibold text-white flex items-center justify-center gap-1.5"
                  >
                    <span>Đặt phòng ngay</span>
                    <span>→</span>
                  </button>

                  {/* Cancellation policy */}
                  <p className="text-xs text-center mt-2 flex items-center justify-center gap-1" style={{ color: 'var(--muted)' }}>
                    <span>✅</span>
                    <span>Hủy miễn phí trước 48h</span>
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

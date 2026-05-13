'use client';

import React, { useEffect, useRef, useState } from 'react';

const amenities = [
  {
    icon: '🛏️',
    title: 'Giường đẹp & sạch sẽ',
    desc: 'Chăn ga gối đầy đủ, thay mới hàng ngày',
    subDesc: 'Vệ sinh chuẩn khách sạn',
    span: 'md:col-span-2 md:row-span-2',
    featured: false,
    image: '/assets/images/z7608273685362_76f45ce1a070fa38d9a15e7c2bc22bd3-1774199887288.jpg',
  },
  {
    icon: '📺',
    title: 'Tivi',
    desc: 'Màn hình phẳng đầy đủ kênh',
    subDesc: 'Smart TV, 50+ kênh cáp',
    span: '',
    featured: false,
    image: '/assets/images/ti-vi-noi_that-1774200625478.jpg',
  },
  {
    icon: '🧊',
    title: 'Tủ lạnh mini',
    desc: 'Tủ lạnh mini tiện lợi trong phòng',
    subDesc: 'Bảo quản đồ uống, thực phẩm cá nhân',
    span: '',
    featured: false,
    image: '/assets/images/image-1774244517055.jpg',
  },
  {
    icon: '📶',
    title: 'Free WiFi tốc độ cao',
    desc: '100 Mbps, dùng được cả phòng',
    subDesc: 'Kết nối ổn định, không giới hạn',
    span: '',
    featured: true,
    image: '/assets/images/amenity-wifi.png',
  },
  {
    icon: '🚗',
    title: 'Đỗ xe miễn phí',
    desc: 'Bãi đỗ xe rộng rãi, an toàn',
    subDesc: 'Không phụ thu, có bảo vệ 24/7',
    span: '',
    featured: true,
    image: '/assets/images/mat-tien-1774244012958.jpg',
  },
  {
    icon: '🛗',
    title: 'Thang máy',
    desc: 'Hiện đại, thuận tiện mọi tầng',
    subDesc: 'Phục vụ tất cả các tầng',
    span: '',
    featured: false,
    image: '/assets/images/z7648100406983_6e3c8e151bc2c64847619497ed618ff2-1774243799523.jpg',
  },
  {
    icon: '🧹',
    title: 'Dọn phòng hàng ngày',
    desc: 'Vệ sinh phòng mỗi sáng',
    subDesc: 'Thay khăn, bổ sung đồ dùng',
    span: '',
    featured: false,
    image: '/assets/images/amenity-cleaning.png',
  },
  {
    icon: '🕐',
    title: 'Hỗ trợ 24/7',
    desc: 'Lễ tân sẵn sàng mọi lúc',
    subDesc: 'Hỗ trợ check-in/out linh hoạt',
    span: '',
    featured: false,
    image: '/assets/images/amenity-reception-24h.png',
  },
  {
    icon: '🏖️',
    title: 'Gần biển & chợ đêm',
    desc: 'Chỉ vài phút đi bộ từ khách sạn',
    subDesc: 'Vị trí trung tâm, tiện di chuyển',
    span: 'md:col-span-2',
    featured: false,
    image: '/assets/images/amenity-beach-market.png',
  },
];

function useCardVisible() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, visible };
}

function AmenityCard({ item, index }: { item: typeof amenities[0]; index: number }) {
  const { ref, visible } = useCardVisible();

  return (
    <div
      ref={ref}
      className={`amenity-card spotlight-card ${item.span} p-4 md:p-6 rounded-2xl relative overflow-hidden flex flex-col`}
      style={{
        background: item.featured
          ? 'linear-gradient(135deg, rgba(201,168,76,0.15) 0%, rgba(201,168,76,0.06) 100%)'
          : 'rgba(255,255,255,0.04)',
        border: item.featured
          ? '1.5px solid rgba(201,168,76,0.45)'
          : '1px solid rgba(255,255,255,0.08)',
        minHeight: item.featured ? '130px' : '110px',
        boxShadow: item.featured ? '0 0 20px rgba(201,168,76,0.12)' : 'none',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(28px)',
        transition: `opacity 0.55s ease, transform 0.55s ease`,
        transitionDelay: visible ? `${index * 75}ms` : '0ms',
      }}
    >
      {item.featured && (
        <span
          className="absolute top-3 right-3 text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded-full"
          style={{
            background: 'rgba(201,168,76,0.2)',
            color: 'var(--primary-light)',
            border: '1px solid rgba(201,168,76,0.4)',
          }}
        >
          Nổi bật
        </span>
      )}
      <div
        className={`mb-2 md:mb-3 ${item.featured ? 'text-3xl md:text-4xl' : 'text-2xl md:text-3xl'}`}
        style={{ filter: item.featured ? 'drop-shadow(0 2px 12px rgba(201,168,76,0.5))' : 'drop-shadow(0 2px 8px rgba(201,168,76,0.3))' }}
      >
        {item.icon}
      </div>
      <h3
        className={`font-display font-medium mb-1 text-white leading-tight ${item.featured ? 'text-base md:text-lg' : 'text-sm md:text-base'}`}
      >
        {item.title}
      </h3>
      <p
        className={`text-xs leading-relaxed hidden sm:block ${item.featured ? 'font-medium' : ''}`}
        style={{ color: item.featured ? 'rgba(201,168,76,0.85)' : '#7A6B5A' }}
      >
        {item.desc}
      </p>
      {item.featured && (
        <p className="text-xs leading-relaxed hidden sm:block mt-0.5" style={{ color: '#7A6B5A' }}>
          {item.subDesc}
        </p>
      )}
      {!item.featured && (
        <p className="text-xs leading-relaxed hidden sm:block mt-0.5" style={{ color: '#5A4D40' }}>
          {item.subDesc}
        </p>
      )}
      {item.image && (
        <div className="mt-3 rounded-xl overflow-hidden flex-1" style={{ minHeight: '130px' }}>
          <img
            src={item.image}
            alt={`${item.title} - tiện ích khách sạn Hoàng Vy`}
            className="w-full h-full object-cover"
            style={{ display: 'block' }}
          />
        </div>
      )}
    </div>
  );
}

export default function AmenitiesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="amenities"
      className="section-padding below-fold"
      style={{ background: 'var(--bg-dark)' }}
    >
      <div className="max-w-content mx-auto">
        {/* Header */}
        <div className={`text-center mb-10 md:mb-14 reveal-up ${visible ? 'active' : ''}`}>
          <span
            className="inline-block text-xs font-semibold tracking-[0.3em] uppercase mb-4"
            style={{ color: 'var(--primary-light)' }}
          >
            03 / Tiện ích
          </span>
          <h2
            className="font-display font-light text-display mb-4 text-white"
          >
            Tiện ích đầy đủ –
            <br />
            <span className="italic" style={{ color: 'var(--primary-light)' }}>
              Kỳ nghỉ thoải mái, tiết kiệm
            </span>
          </h2>
          <p className="text-sm md:text-base max-w-xl mx-auto leading-relaxed" style={{ color: '#9A8A7A' }}>
            Hoàng Vy Hotel cung cấp những tiện nghi thiết thực và hữu ích nhất dành cho khách hàng.
          </p>
        </div>

        {/* Bento Grid — desktop only */}
        <div className="hidden md:grid grid-cols-4 gap-4 md:auto-rows-[minmax(120px,auto)]">
          {amenities.map((item, i) => (
            <AmenityCard key={i} item={item} index={i} />
          ))}
        </div>

        {/* Mobile: horizontal scroll row */}
        <div className="md:hidden flex gap-3 overflow-x-auto pb-3 -mx-4 px-4" style={{ scrollSnapType: 'x mandatory', WebkitOverflowScrolling: 'touch' }}>
          {amenities.map((item, i) => (
            <div
              key={i}
              className="flex-shrink-0 flex flex-col rounded-2xl text-center relative overflow-hidden"
              style={{
                width: item.image ? '160px' : (item.featured ? '130px' : '110px'),
                scrollSnapAlign: 'start',
                background: item.featured
                  ? 'linear-gradient(135deg, rgba(201,168,76,0.15) 0%, rgba(201,168,76,0.06) 100%)'
                  : 'rgba(255,255,255,0.04)',
                border: item.featured
                  ? '1.5px solid rgba(201,168,76,0.45)'
                  : '1px solid rgba(255,255,255,0.08)',
                minHeight: item.image ? '180px' : (item.featured ? '120px' : '100px'),
                boxShadow: item.featured ? '0 0 16px rgba(201,168,76,0.12)' : 'none',
              }}
            >
              {item.image && (
                <div className="w-full overflow-hidden" style={{ height: '100px' }}>
                  <img
                    src={item.image}
                    alt={`${item.title} - tiện ích khách sạn Hoàng Vy`}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <div className={`flex flex-col items-center justify-center p-3 flex-1 ${item.image ? '' : ''}`}>
                <div
                  className={`mb-1.5 ${item.featured ? 'text-2xl' : 'text-xl'}`}
                  style={{ filter: item.featured ? 'drop-shadow(0 2px 12px rgba(201,168,76,0.5))' : 'drop-shadow(0 2px 8px rgba(201,168,76,0.3))' }}
                >
                  {item.icon}
                </div>
                <h3 className={`font-display font-medium text-white leading-tight ${item.featured ? 'text-sm' : 'text-xs'}`}>
                  {item.title}
                </h3>
                {item.featured && (
                  <p className="text-[10px] mt-1 leading-tight" style={{ color: 'rgba(201,168,76,0.8)' }}>
                    {item.desc}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className={`text-center mt-10 md:mt-12 reveal-up ${visible ? 'active' : ''} delay-500`}>
          <p className="text-sm mb-5" style={{ color: '#7A6B5A' }}>
            Tất cả tiện ích bao gồm trong giá phòng — không phụ thu
          </p>
          <button
            onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full text-sm font-semibold transition-all duration-300"
            style={{
              background: 'linear-gradient(135deg, rgba(201,168,76,0.2) 0%, rgba(201,168,76,0.08) 100%)',
              border: '1.5px solid rgba(201,168,76,0.5)',
              color: 'var(--primary-light)',
              minHeight: '48px',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = 'rgba(201,168,76,0.25)';
              (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 0 20px rgba(201,168,76,0.2)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = 'linear-gradient(135deg, rgba(201,168,76,0.2) 0%, rgba(201,168,76,0.08) 100%)';
              (e.currentTarget as HTMLButtonElement).style.boxShadow = 'none';
            }}
          >
            Xem đầy đủ tiện ích → Đặt phòng ngay
          </button>
        </div>
      </div>
    </section>
  );
}
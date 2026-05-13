'use client';

import React, { useEffect, useRef, useState } from 'react';

interface Attraction {
  icon: string;
  name: string;
  distance: string;
  description: string;
  category: string;
  categoryEmoji: string;
  image?: string;
  imageAlt?: string;
  mapsUrl: string;
}

const attractions: Attraction[] = [
  {
    icon: '🏖️',
    name: 'Biển Quy Nhơn',
    distance: '5 phút đi bộ',
    description: 'Bãi biển xanh trong, cát trắng mịn – điểm check-in nổi tiếng nhất Quy Nhơn',
    category: 'Biển',
    categoryEmoji: '🏖️',
    image: '/assets/images/bien-quy-nhon-1774241723544.jpg',
    imageAlt: 'Bãi biển Quy Nhơn nhìn từ trên cao với làn nước xanh trong và bờ cát trắng mịn',
    mapsUrl: 'https://maps.google.com/?q=Bai+bien+Quy+Nhon+Binh+Dinh',
  },
  {
    icon: '🌙',
    name: 'Chợ đêm Quy Nhơn',
    distance: '3 phút đi bộ',
    description: 'Khu chợ đêm sầm uất với hải sản tươi sống, đặc sản địa phương và quà lưu niệm',
    category: 'Ăn uống',
    categoryEmoji: '🍽️',
    image: '/assets/images/cho-dem-1774241855377.jpg',
    imageAlt: 'Chợ đêm Quy Nhơn nhộn nhịp về đêm với các gian hàng hải sản tươi sống và đặc sản địa phương',
    mapsUrl: 'https://maps.google.com/?q=Cho+dem+Quy+Nhon+Binh+Dinh',
  },
  {
    icon: '⛪',
    name: 'Nhà thờ Quy Nhơn',
    distance: '7 phút đi bộ',
    description: 'Nhà thờ Chính tòa Quy Nhơn – công trình kiến trúc Pháp cổ kính, điểm tham quan văn hóa',
    category: 'Di tích',
    categoryEmoji: '🏛️',
    image: '/assets/images/nha-tho-chinh-toa-quy-nhon-2-1755363251-1774241958565.jpg',
    imageAlt: 'Nhà thờ Chính tòa Quy Nhơn với kiến trúc Pháp cổ kính, tháp chuông cao vút và khuôn viên xanh mát',
    mapsUrl: 'https://maps.google.com/?q=Nha+tho+Chinh+toa+Quy+Nhon',
  },
  {
    icon: '🍜',
    name: 'FLC Quy Nhơn',
    distance: '5 phút đi bộ',
    description: 'Hàng loạt quán ăn ngon: bún chả cá, bánh xèo, nem nướng Quy Nhơn đặc trưng',
    category: 'Ăn uống',
    categoryEmoji: '🍽️',
    image: '/assets/images/flc-1774242082164.jpg',
    imageAlt: 'FLC Sea Tower Quy Nhơn – tòa nhà cao tầng hiện đại nổi bật bên bờ biển Quy Nhơn',
    mapsUrl: 'https://maps.google.com/?q=FLC+Quy+Nhon+Binh+Dinh',
  },
  {
    icon: '🏛️',
    name: 'Tháp Đôi Quy Nhơn',
    distance: '15 phút đi xe',
    description: 'Di tích Chăm Pa nghìn năm tuổi – biểu tượng lịch sử của thành phố Quy Nhơn',
    category: 'Di tích',
    categoryEmoji: '🏛️',
    image: '/assets/images/thap-doi-1774242205744.jpg',
    imageAlt: 'Tháp Đôi Quy Nhơn – cặp tháp Chăm Pa cổ nghìn năm tuổi, biểu tượng lịch sử của thành phố Quy Nhơn',
    mapsUrl: 'https://maps.google.com/?q=Thap+Doi+Quy+Nhon+Binh+Dinh',
  },
  {
    icon: '🛒',
    name: 'Siêu thị & Trung tâm mua sắm',
    distance: '5 phút đi bộ',
    description: 'Co.opmart, các cửa hàng tiện lợi và trung tâm thương mại ngay gần khách sạn',
    category: 'Mua sắm',
    categoryEmoji: '🛍️',
    image: '/assets/images/28-Copy1-1774242914760.jpg',
    imageAlt: 'Kim Cúc Plaza – siêu thị và trung tâm mua sắm gần khách sạn Hoàng Vy tại Quy Nhơn',
    mapsUrl: 'https://maps.google.com/?q=Kim+Cuc+Plaza+Quy+Nhon',
  },
  {
    icon: '🚌',
    name: 'Eo Gió Kỳ Co',
    distance: '10 phút đi xe',
    description: 'Kết nối dễ dàng đến các tỉnh thành lân cận và điểm du lịch trong vùng',
    category: 'Biển',
    categoryEmoji: '🏖️',
    image: '/assets/images/cb3c221f-ky-co-eo-gio-1-1774243058083.jpg',
    imageAlt: 'Eo Gió Kỳ Co – vịnh biển hoang sơ tuyệt đẹp với vách đá dựng đứng và làn nước xanh trong vắt tại Bình Định',
    mapsUrl: 'https://maps.google.com/?q=Eo+Gio+Ky+Co+Binh+Dinh',
  },
  {
    icon: '🍹',
    name: 'Quán cà phê view biển',
    distance: '5 phút đi bộ',
    description: 'Nhiều quán cà phê, bar biển với view đẹp – lý tưởng để thư giãn buổi sáng và chiều tối',
    category: 'Ăn uống',
    categoryEmoji: '🍽️',
    image: '/assets/images/cafe-1774243178622.jpg',
    imageAlt: 'Quán cà phê view biển Quy Nhơn với không gian thoáng đãng nhìn ra biển xanh, lý tưởng để thư giãn',
    mapsUrl: 'https://maps.google.com/?q=cafe+view+bien+Quy+Nhon',
  },
];

const categoryColors: Record<string, string> = {
  'Biển': '#4ade80',
  'Ăn uống': '#fb923c',
  'Di tích': '#60a5fa',
  'Mua sắm': '#f472b6',
  'Giao thông': '#94a3b8',
  'Giải trí': '#fbbf24',
};

export default function LocationSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="location"
      ref={sectionRef}
      className="section-padding"
      style={{ background: 'var(--bg-cream)' }}
      aria-label="Vị trí và điểm tham quan lân cận"
    >
      <div className="max-w-content mx-auto">
        {/* Header */}
        <div className={`text-center mb-14 reveal-up ${isVisible ? 'active' : ''}`}>
          <span
            className="inline-block text-xs font-semibold tracking-widest uppercase mb-4 px-4 py-1.5 rounded-full"
            style={{ background: 'rgba(139,105,20,0.1)', color: 'var(--primary)', border: '1px solid rgba(139,105,20,0.2)' }}
          >
            Vị trí thuận tiện
          </span>
          <h2
            className="font-display font-light mb-3"
            style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', letterSpacing: '-0.02em', color: 'var(--foreground)' }}
          >
            Ngay Trung Tâm –
            <br />
            <span className="italic" style={{ color: 'var(--primary)' }}>Mọi Thứ Trong Tầm Tay</span>
          </h2>
          {/* Subtitle */}
          <p className="text-sm font-medium mb-3" style={{ color: 'var(--primary)' }}>
            ✨ Tất cả cách khách sạn dưới 10 phút
          </p>
          <p className="text-sm leading-relaxed max-w-lg mx-auto" style={{ color: 'var(--muted)' }}>
            Hoàng Vy Hotel tọa lạc tại 08 Bùi Tư Toàn, P. Nguyễn Thị Định – trung tâm Quy Nhơn.
            Đi bộ vài phút là đến biển, chợ đêm và các điểm ăn uống nổi tiếng.
          </p>
        </div>

        {/* Address card */}
        <div
          className={`reveal-up ${isVisible ? 'active' : ''} delay-100 mb-10 p-5 md:p-6 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center gap-4`}
          style={{ background: 'white', border: '1px solid var(--border)', boxShadow: '0 4px 20px rgba(44,24,16,0.06)' }}
        >
          <div
            className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
            style={{ background: 'rgba(139,105,20,0.1)' }}
          >
            📍
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-sm mb-0.5" style={{ color: 'var(--foreground)' }}>
              08 Bùi Tư Toàn, khu nội bộ Nguyễn Văn Cừ
            </p>
            <p className="text-sm" style={{ color: 'var(--muted)' }}>
              P. Nguyễn Thị Định, TP. Quy Nhơn, Bình Định
            </p>
          </div>
          <a
            href="https://maps.google.com/?q=Hoang+Vy+Hotel+Quy+Nhon"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-3 rounded-full text-sm font-semibold text-white transition-all duration-300 hover:opacity-90"
            style={{ background: 'linear-gradient(135deg, #8B6914, #C9A84C)', minHeight: '48px' }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            Xem bản đồ
          </a>
        </div>

        {/* Attractions grid — desktop */}
        <div className="hidden sm:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {attractions.map((item, i) => (
            <div
              key={i}
              className={`reveal-up ${isVisible ? 'active' : ''} spotlight-card rounded-2xl overflow-hidden group`}
              style={{
                background: 'white',
                border: '1px solid var(--border)',
                boxShadow: '0 2px 12px rgba(44,24,16,0.05)',
                transitionDelay: `${i * 60}ms`,
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-6px)';
                (e.currentTarget as HTMLDivElement).style.boxShadow = '0 12px 32px rgba(44,24,16,0.13)';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)';
                (e.currentTarget as HTMLDivElement).style.boxShadow = '0 2px 12px rgba(44,24,16,0.05)';
              }}
            >
              {item.image && (
                <div className="w-full h-32 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.imageAlt || item.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
              )}
              <div className={item.image ? 'p-4' : 'p-5'}>
                {/* Category badge */}
                <div className="mb-2">
                  <span
                    className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full font-medium"
                    style={{
                      background: `${categoryColors[item.category] || '#94a3b8'}20`,
                      color: categoryColors[item.category] || '#94a3b8',
                    }}
                  >
                    {item.categoryEmoji} {item.category}
                  </span>
                </div>
                <div className="flex items-start gap-3 mb-3">
                  <span className="text-2xl flex-shrink-0">{item.icon}</span>
                  <div className="flex-1 min-w-0">
                    <h3
                      className="font-semibold text-sm leading-tight transition-transform duration-300 group-hover:-translate-y-0.5"
                      style={{ color: 'var(--foreground)' }}
                    >
                      {item.name}
                    </h3>
                  </div>
                </div>
                <p className="text-xs leading-relaxed mb-3" style={{ color: 'var(--muted)' }}>
                  {item.description}
                </p>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: 'var(--primary)', flexShrink: 0 }} aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                    <span className="text-xs font-semibold" style={{ color: 'var(--primary)' }}>
                      {item.distance}
                    </span>
                  </div>
                  <a
                    href={item.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-xs font-medium hover:underline transition-colors duration-200"
                    style={{ color: 'var(--primary)' }}
                    aria-label={`Xem bản đồ ${item.name}`}
                  >
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    Xem bản đồ
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile: horizontal scroll */}
        <div className="sm:hidden flex gap-3 overflow-x-auto pb-3 -mx-4 px-4" style={{ scrollSnapType: 'x mandatory', WebkitOverflowScrolling: 'touch' }}>
          {attractions.map((item, i) => (
            <div
              key={i}
              className="flex-shrink-0 rounded-2xl overflow-hidden"
              style={{
                width: '200px',
                scrollSnapAlign: 'start',
                background: 'white',
                border: '1px solid var(--border)',
                boxShadow: '0 2px 12px rgba(44,24,16,0.05)',
              }}
            >
              {item.image && (
                <div className="w-full h-28 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.imageAlt || item.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <div className={item.image ? 'p-3' : 'p-4'}>
                {/* Category badge */}
                <div className="mb-2">
                  <span
                    className="inline-flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded-full font-medium"
                    style={{
                      background: `${categoryColors[item.category] || '#94a3b8'}20`,
                      color: categoryColors[item.category] || '#94a3b8',
                    }}
                  >
                    {item.categoryEmoji} {item.category}
                  </span>
                </div>
                <div className="flex items-start gap-2 mb-2">
                  <span className="text-xl flex-shrink-0">{item.icon}</span>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-xs leading-tight" style={{ color: 'var(--foreground)' }}>
                      {item.name}
                    </h3>
                  </div>
                </div>
                <p className="text-[11px] leading-relaxed mb-2" style={{ color: 'var(--muted)' }}>
                  {item.description}
                </p>
                <div className="flex items-center justify-between gap-1">
                  <div className="flex items-center gap-1">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: 'var(--primary)', flexShrink: 0 }} aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                    <span className="text-[11px] font-semibold" style={{ color: 'var(--primary)' }}>
                      {item.distance}
                    </span>
                  </div>
                  <a
                    href={item.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-0.5 text-[10px] font-medium hover:underline"
                    style={{ color: 'var(--primary)' }}
                    aria-label={`Xem bản đồ ${item.name}`}
                  >
                    <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    Bản đồ
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Google Maps embed */}
        <div
          className={`reveal-up ${isVisible ? 'active' : ''} delay-300 mt-10 rounded-2xl overflow-hidden`}
          style={{ border: '1px solid var(--border)', height: 'clamp(240px, 50vw, 320px)' }}
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3877.5!2d109.2197!3d13.7830!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTPCsDQ2JzU4LjgiTiAxMDnCsDEzJzEwLjkiRQ!5e0!3m2!1svi!2svn!4v1"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Bản đồ Hoàng Vy Hotel Quy Nhơn"
            aria-label="Google Maps vị trí khách sạn Hoàng Vy"
          />
        </div>
      </div>
    </section>
  );
}

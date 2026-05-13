'use client';

import React, { useEffect, useRef, useState } from 'react';

const reviews = [
  {
    name: 'Chị Lan Anh',
    location: 'Đà Nẵng',
    role: 'Du khách, @lananhtravels',
    rating: 5,
    stat: '4.8★',
    statLabel: 'ĐÁNH GIÁ',
    text: '"Phòng sạch sẽ, giường êm ái, nhân viên cực kỳ nhiệt tình. Tôi đã ở nhiều nơi ở Quy Nhơn nhưng Hoàng Vy thực sự đặc biệt — ấm áp như ở nhà."',
    roomType: 'Phòng Đôi Nhỏ · 2 đêm',
    avatarColor: '#C9A84C',
    avatarLetter: 'L',
  },
  {
    name: 'Anh Minh Tuấn',
    location: 'TP.HCM',
    role: 'Doanh nhân, TP.HCM',
    rating: 5,
    stat: '500+',
    statLabel: 'LƯỢT KHÁCH',
    text: '"Đặt trực tiếp giá tốt hơn Booking.com, WiFi mạnh, đỗ xe miễn phí. Check-in nhanh, không rườm rà. Sẽ quay lại lần sau khi ghé Quy Nhơn công tác."',
    roomType: 'Phòng Đơn · 1 đêm',
    avatarColor: '#8B6914',
    avatarLetter: 'M',
  },
  {
    name: 'Gia đình chị Hoa',
    location: 'Hà Nội',
    role: 'Khách gia đình, Hà Nội',
    rating: 5,
    stat: '96%',
    statLabel: 'HÀI LÒNG',
    text: '"Phòng đôi lớn rộng rãi, thang máy tiện cho trẻ nhỏ và người lớn tuổi. Nhân viên hỗ trợ 24/7 tận tình, vị trí gần biển đi bộ chỉ vài phút."',
    roomType: 'Phòng Đôi Lớn · 3 đêm',
    avatarColor: '#6B4F0E',
    avatarLetter: 'H',
  },
  {
    name: 'Anh Tuấn',
    location: 'Nha Trang',
    role: 'Khách quen, Nha Trang',
    rating: 5,
    stat: '150+',
    statLabel: 'ĐÁNH GIÁ 5★',
    text: '"Giá hợp lý, phòng sạch, gần chợ đêm và quán ăn ngon. Lần thứ 3 tôi quay lại Hoàng Vy — luôn chọn đúng phòng 202 vì view đẹp và yên tĩnh."',
    roomType: 'Phòng Đôi Nhỏ · 2 đêm',
    avatarColor: '#2C1810',
    avatarLetter: 'T',
  },
];

function StarRow({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} style={{ color: i <= rating ? '#C9A84C' : 'rgba(201,168,76,0.3)', fontSize: '16px' }}>
          ★
        </span>
      ))}
    </div>
  );
}

interface ReviewCardProps {
  review: typeof reviews[0];
  delay?: number;
  visible: boolean;
}

function ReviewCard({ review, delay = 0, visible }: ReviewCardProps) {
  return (
    <div
      className={`reveal-up ${visible ? 'active' : ''} flex flex-col rounded-2xl p-5 h-full`}
      style={{
        transitionDelay: `${delay}ms`,
        background: 'rgba(255,255,255,0.04)',
        border: '1px solid rgba(201,168,76,0.18)',
      }}
    >
      {/* Top row: stars + stat */}
      <div className="flex items-start justify-between mb-4">
        <StarRow rating={review.rating} />
        <div className="text-right">
          <div className="font-bold text-lg leading-none" style={{ color: '#fff' }}>{review.stat}</div>
          <div className="text-xs tracking-widest mt-0.5" style={{ color: 'rgba(201,168,76,0.7)' }}>{review.statLabel}</div>
        </div>
      </div>

      {/* Quote */}
      <p className="text-sm leading-relaxed flex-1 mb-4" style={{ color: 'rgba(255,255,255,0.82)' }}>
        {review.text}
      </p>

      {/* Room badge */}
      <div className="mb-4">
        <span
          className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full"
          style={{ background: 'rgba(201,168,76,0.12)', border: '1px solid rgba(201,168,76,0.3)', color: '#C9A84C' }}
        >
          <span>🏠</span>
          {review.roomType}
        </span>
      </div>

      {/* Divider */}
      <div style={{ height: '1px', background: 'rgba(255,255,255,0.08)', marginBottom: '14px' }} />

      {/* Avatar + name */}
      <div className="flex items-center gap-3">
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
          style={{ background: review.avatarColor }}
        >
          {review.avatarLetter}
        </div>
        <div>
          <div className="font-semibold text-sm" style={{ color: '#fff' }}>{review.name}</div>
          <div className="text-xs" style={{ color: 'rgba(255,255,255,0.45)' }}>{review.role}</div>
        </div>
      </div>
    </div>
  );
}

function MobileCarousel({ visible }: { visible: boolean }) {
  const [current, setCurrent] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const goTo = (index: number) => {
    setCurrent(Math.max(0, Math.min(reviews.length - 1, index)));
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) return;
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) > 40) {
      if (diff > 0) goTo(current + 1);
      else goTo(current - 1);
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  return (
    <div className={`reveal-up ${visible ? 'active' : ''}`}>
      <div
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        className="select-none"
      >
        <ReviewCard review={reviews[current]} visible={visible} />
      </div>

      {/* Dot indicators */}
      <div className="flex items-center justify-center gap-2 mt-5">
        {reviews.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            aria-label={`Đánh giá ${i + 1}`}
            className="rounded-full transition-all duration-300"
            style={{
              width: i === current ? '20px' : '8px',
              height: '8px',
              background: i === current ? '#C9A84C' : 'rgba(201,168,76,0.25)',
            }}
          />
        ))}
      </div>

      <p className="text-center text-xs mt-2" style={{ color: 'rgba(255,255,255,0.35)' }}>
        Vuốt để xem thêm đánh giá
      </p>
    </div>
  );
}

export default function ReviewsSection() {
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
      id="reviews"
      className="section-padding below-fold"
      style={{ background: '#1a1208' }}
    >
      <div className="max-w-content mx-auto">
        {/* Header */}
        <div className={`mb-12 reveal-up ${visible ? 'active' : ''}`}>
          {/* Label pill */}
          <div className="mb-5">
            <span
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase px-4 py-2 rounded-full"
              style={{ border: '1px solid rgba(201,168,76,0.4)', color: '#C9A84C' }}
            >
              <span>☆</span> KHÁCH HÀNG NÓI GÌ
            </span>
          </div>

          {/* Big heading */}
          <h2
            className="font-display font-bold mb-5 leading-tight"
            style={{ color: '#fff', fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
          >
            Hơn 500 khách đã{' '}
            <span className="italic" style={{ color: '#C9A84C' }}>yêu thích</span>
            <br />
            chúng tôi.
          </h2>

          {/* Subtitle */}
          <p
            className="text-sm leading-relaxed max-w-lg"
            style={{ color: 'rgba(255,255,255,0.55)' }}
          >
            Mỗi đánh giá là một câu chuyện — về sự ấm áp, về kỷ niệm, về những khoảnh khắc không thể quên tại Hoàng Vy.
          </p>
        </div>

        {/* Mobile: single-card swipe carousel */}
        <div className="md:hidden">
          <MobileCarousel visible={visible} />
        </div>

        {/* Desktop: 4-column grid */}
        <div className="hidden md:grid grid-cols-4 gap-4">
          {reviews.map((review, i) => (
            <ReviewCard key={i} review={review} delay={i * 100} visible={visible} />
          ))}
        </div>

        {/* Google review CTA */}
        <div
          className={`text-center mt-10 p-5 rounded-2xl reveal-up ${visible ? 'active' : ''} delay-500`}
          style={{ background: 'rgba(201,168,76,0.06)', border: '1px solid rgba(201,168,76,0.15)' }}
        >
          <p className="text-sm mb-3" style={{ color: 'rgba(255,255,255,0.6)' }}>
            Bạn đã nghỉ tại Hoàng Vy? Hãy để lại đánh giá trên Google để giúp khách khác yên tâm hơn nhé!
          </p>
          <a
            href="https://www.google.com/maps/search/Hoàng+Vy+Hotel+Quy+Nhơn"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300"
            style={{ background: 'transparent', border: '1.5px solid #C9A84C', color: '#C9A84C' }}
          >
            <span>⭐</span>
            Đánh giá trên Google Maps
          </a>
        </div>
      </div>
    </section>
  );
}
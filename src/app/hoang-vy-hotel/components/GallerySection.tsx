'use client';

import React, { useState, useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';
import { getBlurDataURL } from '@/lib/blurDataURLs';

interface GalleryImage {
  src: string;
  alt: string;
  label: string;
}

const galleryImages: GalleryImage[] = [
  {
    src: '/assets/images/mat-tien-1774158540462.jpg',
    alt: 'Mặt tiền khách sạn Hoàng Vy Quy Nhơn - tòa nhà hiện đại tại trung tâm thành phố',
    label: 'Mặt tiền khách sạn',
  },
  {
    src: '/assets/images/phong-thuc-te-doi-nho-1.png',
    alt: 'Phòng đôi nhỏ thực tế Hoàng Vy Hotel - hai giường đơn sạch sẽ, điều hòa, sàn gạch sáng',
    label: 'Phòng đôi nhỏ (Twin)',
  },
  {
    src: '/assets/images/phong-thuc-te-doi-nho-2.png',
    alt: 'Toàn cảnh phòng đôi nhỏ Hoàng Vy - khu vực ngồi, tủ quần áo và cửa ra ban công',
    label: 'Phòng đôi nhỏ – tổng thể',
  },
  {
    src: '/assets/images/phong-thuc-te-doi-nho-3.png',
    alt: 'Phòng twin bed Hoàng Vy Hotel - hai giường đơn trắng sạch, điều hòa và quạt treo tường',
    label: 'Phòng twin bed',
  },
  {
    src: '/assets/images/phong-thuc-te-doi-lon-1.png',
    alt: 'Phòng đôi lớn Hoàng Vy - giường đôi và giường đơn, nội thất gỗ ấm áp',
    label: 'Phòng đôi lớn',
  },
  {
    src: '/assets/images/phong-thuc-te-doi-lon-2.png',
    alt: 'Phòng đôi lớn Hoàng Vy Hotel - hai giường đôi rộng rãi, ban công view thành phố',
    label: 'Phòng đôi lớn – ban công',
  },
  {
    src: '/assets/images/phong-thuc-te-don-1.png',
    alt: 'Phòng đơn Superior thực tế Hoàng Vy - giường đơn sạch sẽ, điều hòa, view hành lang sáng',
    label: 'Phòng đơn Superior',
  },
  {
    src: '/assets/images/phong-thuc-te-noi-that-1.png',
    alt: 'Nội thất phòng Hoàng Vy - tivi treo tường, khu vực ngồi, tủ quần áo và tủ lạnh mini',
    label: 'Tivi & Nội thất',
  },
];


export default function GallerySection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  // Mobile carousel state
  const [mobileIndex, setMobileIndex] = useState(0);
  const touchStartX = useRef<number>(0);
  const touchEndX = useRef<number>(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {if (entry.isIntersecting) setIsVisible(true);},
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setIsLightboxOpen(true);
  };

  const closeLightbox = () => setIsLightboxOpen(false);

  const prevLightbox = () => setLightboxIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  const nextLightbox = () => setLightboxIndex((prev) => (prev + 1) % galleryImages.length);

  const prevMobile = () => setMobileIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  const nextMobile = () => setMobileIndex((prev) => (prev + 1) % galleryImages.length);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.changedTouches[0].clientX;
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    touchEndX.current = e.changedTouches[0].clientX;
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) > 40) {
      if (diff > 0) nextMobile();
      else prevMobile();
    }
  };

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (!isLightboxOpen) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') prevLightbox();
      if (e.key === 'ArrowRight') nextLightbox();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isLightboxOpen]);

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="section-padding"
      style={{ background: 'var(--bg-dark)' }}
      aria-label="Gallery ảnh khách sạn Hoàng Vy">
      
      <div className="max-w-content mx-auto">
        {/* Header */}
        <div className={`text-center mb-12 reveal-up ${isVisible ? 'active' : ''}`}>
          <span
            className="inline-block text-xs font-semibold tracking-widest uppercase mb-4 px-4 py-1.5 rounded-full"
            style={{ background: 'rgba(201,168,76,0.15)', color: 'var(--primary-light)', border: '1px solid rgba(201,168,76,0.25)' }}>
            Hình ảnh thực tế
          </span>
          <h2
            className="font-display font-light text-white mb-4"
            style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', letterSpacing: '-0.02em' }}>
            Khám Phá Không Gian
            <br />
            <span className="italic" style={{ color: 'var(--primary-light)' }}>Hoàng Vy Hotel</span>
          </h2>
          <p className="text-sm leading-relaxed max-w-lg mx-auto" style={{ color: 'rgba(255,255,255,0.55)' }}>
            Ảnh thực tế phòng nghỉ, khu vực chung và mặt tiền khách sạn tại trung tâm Quy Nhơn
          </p>
        </div>

        {/* ── MOBILE CAROUSEL (hidden on md+) ── */}
        <div className={`md:hidden reveal-up ${isVisible ? 'active' : ''} delay-200`}>
          <div
            className="relative w-full rounded-2xl overflow-hidden"
            style={{ height: '260px' }}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <AppImage
              src={galleryImages[mobileIndex]?.src || ''}
              alt={galleryImages[mobileIndex]?.alt || ''}
              fill
              className="object-cover"
              sizes="100vw"
              priority
              placeholder="blur"
              blurDataURL={getBlurDataURL(galleryImages[mobileIndex]?.src || '')}
            />
            {/* Label */}
            <div className="absolute bottom-3 left-3">
              <span
                className="text-xs font-semibold px-3 py-1.5 rounded-full text-white"
                style={{ background: 'rgba(26,15,8,0.7)', backdropFilter: 'blur(8px)' }}>
                {galleryImages[mobileIndex]?.label}
              </span>
            </div>
            {/* Counter */}
            <div className="absolute top-3 right-3">
              <span
                className="text-xs font-semibold px-3 py-1.5 rounded-full text-white"
                style={{ background: 'rgba(26,15,8,0.7)', backdropFilter: 'blur(8px)' }}>
                {mobileIndex + 1} / {galleryImages.length}
              </span>
            </div>
            {/* Prev / Next arrows */}
            <button
              onClick={prevMobile}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full flex items-center justify-center text-white text-lg font-bold"
              style={{ background: 'rgba(201,168,76,0.85)' }}
              aria-label="Ảnh trước"
            >‹</button>
            <button
              onClick={nextMobile}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full flex items-center justify-center text-white text-lg font-bold"
              style={{ background: 'rgba(201,168,76,0.85)' }}
              aria-label="Ảnh tiếp theo"
            >›</button>
          </div>
          {/* Dot indicators */}
          <div className="flex justify-center gap-1.5 mt-3">
            {galleryImages.map((_, i) => (
              <button
                key={i}
                onClick={() => setMobileIndex(i)}
                className="rounded-full transition-all duration-200"
                style={{
                  width: i === mobileIndex ? '20px' : '6px',
                  height: '6px',
                  background: i === mobileIndex ? 'var(--primary-light)' : 'rgba(255,255,255,0.3)',
                }}
                aria-label={`Ảnh ${i + 1}`}
              />
            ))}
          </div>
          <p className="text-center text-xs mt-2" style={{ color: 'rgba(255,255,255,0.4)' }}>
            Vuốt để xem thêm
          </p>
        </div>

        {/* ── DESKTOP: Featured image + thumbnails (hidden on mobile) ── */}
        <div className={`hidden md:block reveal-up ${isVisible ? 'active' : ''} delay-200`}>
          {/* Featured large image */}
          <div
            className="relative w-full rounded-2xl overflow-hidden cursor-pointer mb-4 group"
            style={{ height: 'clamp(280px, 50vw, 520px)' }}
            onClick={() => openLightbox(activeIndex)}
            role="button"
            aria-label={`Xem ảnh lớn: ${galleryImages[activeIndex]?.label}`}>
            
            <AppImage
              src={galleryImages[activeIndex]?.src || ''}
              alt={galleryImages[activeIndex]?.alt || ''}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="80vw"
              priority
              placeholder="blur"
              blurDataURL={getBlurDataURL(galleryImages[activeIndex]?.src || '')} />
            
            <div
              className="absolute inset-0 transition-opacity duration-300 opacity-0 group-hover:opacity-100 flex items-center justify-center"
              style={{ background: 'rgba(26,15,8,0.4)' }}>
              <div
                className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white"
                style={{ background: 'rgba(201,168,76,0.9)', backdropFilter: 'blur(8px)' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                </svg>
                Xem ảnh lớn
              </div>
            </div>
            <div className="absolute bottom-4 left-4">
              <span
                className="text-xs font-semibold px-3 py-1.5 rounded-full text-white"
                style={{ background: 'rgba(26,15,8,0.7)', backdropFilter: 'blur(8px)' }}>
                {galleryImages[activeIndex]?.label}
              </span>
            </div>
            <div className="absolute top-4 right-4">
              <span
                className="text-xs font-semibold px-3 py-1.5 rounded-full text-white"
                style={{ background: 'rgba(26,15,8,0.7)', backdropFilter: 'blur(8px)' }}>
                {activeIndex + 1} / {galleryImages.length}
              </span>
            </div>
          </div>

          {/* Thumbnail grid */}
          <div className="grid grid-cols-6 gap-2">
            {galleryImages.map((img, i) =>
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className="relative rounded-xl overflow-hidden group focus:outline-none"
              style={{
                height: 'clamp(60px, 10vw, 90px)',
                border: i === activeIndex ? '2px solid var(--primary-light)' : '2px solid transparent',
                transition: 'border-color 0.2s ease'
              }}
              aria-label={`Chọn ảnh: ${img.label}`}
              aria-pressed={i === activeIndex}>
              <AppImage
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition-all duration-300 group-hover:scale-110"
                sizes="16vw"
                placeholder="blur"
                blurDataURL={getBlurDataURL(img.src)} />
              <div
                className="absolute inset-0 transition-opacity duration-200"
                style={{ background: i === activeIndex ? 'rgba(201,168,76,0.15)' : 'rgba(26,15,8,0.3)' }} />
            </button>
            )}
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {isLightboxOpen &&
      <div
        className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
        style={{ background: 'rgba(0,0,0,0.92)' }}
        onClick={closeLightbox}
        role="dialog"
        aria-modal="true"
        aria-label="Xem ảnh lớn">
        
          <div
          className="relative w-full max-w-4xl"
          onClick={(e) => e.stopPropagation()}>
          
            <div className="relative rounded-2xl overflow-hidden" style={{ height: 'clamp(300px, 70vh, 680px)' }}>
              <AppImage
              src={galleryImages[lightboxIndex]?.src || ''}
              alt={galleryImages[lightboxIndex]?.alt || ''}
              fill
              className="object-contain"
              sizes="90vw"
              placeholder="blur"
              blurDataURL={getBlurDataURL(galleryImages[lightboxIndex]?.src || '')} />
            </div>
            <p className="text-center mt-3 text-sm" style={{ color: 'rgba(255,255,255,0.7)' }}>
              {galleryImages[lightboxIndex]?.label} — {lightboxIndex + 1}/{galleryImages.length}
            </p>

            <button
            onClick={prevLightbox}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 sm:-translate-x-4 w-10 h-10 rounded-full flex items-center justify-center text-white transition-all hover:scale-110 active:scale-95"
            style={{ background: 'rgba(201,168,76,0.9)' }}
            aria-label="Ảnh trước">
              ‹
            </button>
            <button
            onClick={nextLightbox}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 sm:translate-x-4 w-10 h-10 rounded-full flex items-center justify-center text-white transition-all hover:scale-110 active:scale-95"
            style={{ background: 'rgba(201,168,76,0.9)' }}
            aria-label="Ảnh tiếp theo">
              ›
            </button>

            <button
            onClick={closeLightbox}
            className="absolute -top-3 -right-3 sm:-top-4 sm:-right-4 w-9 h-9 rounded-full flex items-center justify-center text-white transition-all hover:scale-110 active:scale-95"
            style={{ background: 'rgba(139,105,20,0.9)' }}
            aria-label="Đóng">
              ✕
            </button>
          </div>
        </div>
      }
    </section>
  );
}

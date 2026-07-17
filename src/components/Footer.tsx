'use client';

import React, { useState } from 'react';
import AppLogo from '@/components/ui/AppLogo';

interface AccordionColProps {
  title: string;
  children: React.ReactNode;
}

function AccordionCol({ title, children }: AccordionColProps) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b md:border-b-0" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
      {/* Mobile: toggle header */}
      <button
        className="md:hidden w-full flex items-center justify-between py-4 text-left"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        <h4 className="text-xs font-semibold tracking-[0.2em] uppercase" style={{ color: 'var(--primary-light)' }}>
          {title}
        </h4>
        <svg
          width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
          style={{ color: 'var(--primary-light)', transform: open ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s ease', flexShrink: 0 }}
          aria-hidden="true"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>
      {/* Desktop: always-visible title */}
      <h4 className="hidden md:block text-xs font-semibold tracking-[0.2em] uppercase mb-5" style={{ color: 'var(--primary-light)' }}>
        {title}
      </h4>
      {/* Content: hidden on mobile when closed */}
      <div className={`${open ? 'block' : 'hidden'} md:block pb-4 md:pb-0`}>
        {children}
      </div>
    </div>
  );
}

export default function Footer() {
  return (
    <footer
      className="border-t"
      style={{ borderColor: 'rgba(201,168,76,0.15)', background: '#1A1208' }}
      id="contact"
    >
      {/* Main footer grid */}
      <div className="max-w-content mx-auto px-4 md:px-8 py-10 md:py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 md:gap-10">
        {/* Col 1 - Hotel Info (no accordion, always visible) */}
        <div className="lg:col-span-1 pb-6 md:pb-0 border-b md:border-b-0" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
          <div className="flex items-center gap-2 mb-4">
            <AppLogo size={36} />
            <div>
              <div className="font-display font-medium text-base" style={{ color: 'var(--primary-light)' }}>
                Hoàng Vy Hotel
              </div>
              <div className="text-[10px] tracking-widest uppercase" style={{ color: '#7A6B5A' }}>
                Quy Nhơn
              </div>
            </div>
          </div>
          <p className="text-sm leading-relaxed mb-4" style={{ color: '#9A8A7A' }}>
            Khách sạn gần biển trung tâm Quy Nhơn. Phòng sạch sẽ, giường êm ái.
            Free WiFi & Parking miễn phí.
          </p>
          <p className="text-xs" style={{ color: '#7A6B5A' }}>Giá từ <strong style={{ color: 'var(--primary-light)' }}>300.000đ</strong>/đêm</p>
        </div>

        {/* Col 2 - Contact */}
        <AccordionCol title="Liên hệ">
          <ul className="space-y-3 text-sm" style={{ color: '#9A8A7A' }}>
            <li>
              <a href="tel:0868709349" className="flex items-center gap-2 hover:text-white transition-colors">
                <span>📞</span>
                <span>0868 709 349 (Zalo)</span>
              </a>
            </li>
            <li>
              <a href="tel:0906533202" className="flex items-center gap-2 hover:text-white transition-colors">
                <span>📞</span>
                <span>0906 533 202</span>
              </a>
            </li>
            <li>
              <a href="mailto:hoangvyhotelquynhon@gmail.com" className="flex items-center gap-2 hover:text-white transition-colors break-all">
                <span>✉️</span>
                <span>hoangvyhotelquynhon@gmail.com</span>
              </a>
            </li>
            <li>
              <a
                href="https://m.me/100086543192676"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <span>💬</span>
                <span>Nhắn Messenger</span>
              </a>
            </li>
            <li>
              <a
                href="https://zalo.me/0868709349"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <span>💬</span>
                <span>Chat Zalo OA</span>
              </a>
            </li>
            <li className="pt-1 text-xs" style={{ color: '#7A6B5A' }}>
              08 Bùi Tư Toàn, P. Nguyễn Thị Định,<br />TP. Quy Nhơn, Bình Định
            </li>
          </ul>
        </AccordionCol>

        {/* Col 3 - Quick Links */}
        <AccordionCol title="Liên kết nhanh">
          <ul className="space-y-2.5">
            {[
              { label: 'Trang chủ', href: '#' },
              { label: 'Phòng nghỉ', href: '#rooms' },
              { label: 'Tiện ích', href: '#amenities' },
              { label: 'Bảng giá', href: '#pricing' },
              { label: 'Đặt phòng', href: '#booking' },
              { label: 'Liên hệ', href: '#contact' },
            ]?.map((link) => (
              <li key={link?.href}>
                <a
                  href={link?.href}
                  className="text-sm transition-colors hover:text-white"
                  style={{ color: '#9A8A7A' }}
                >
                  {link?.label}
                </a>
              </li>
            ))}
          </ul>
        </AccordionCol>

        {/* Col 4 - Social */}
        <AccordionCol title="Mạng xã hội">
          <div className="space-y-3">
            <a
              href="https://www.facebook.com/people/Khách-sạn-Hoàng-Vy/100086543192676"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-sm transition-colors hover:text-white group"
              style={{ color: '#9A8A7A' }}
            >
              <div className="w-9 h-9 rounded-full flex items-center justify-center text-white text-sm transition-transform group-hover:scale-110"
                style={{ background: '#1877F2' }}>
                f
              </div>
              <div>
                <div className="font-medium" style={{ color: 'inherit' }}>Facebook</div>
                <div className="text-xs" style={{ color: '#7A6B5A' }}>Hoàng Vy Hotel Quy Nhơn</div>
              </div>
            </a>
            <a
              href="https://zalo.me/0868709349"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-sm transition-colors hover:text-white group"
              style={{ color: '#9A8A7A' }}
            >
              <div className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold transition-transform group-hover:scale-110"
                style={{ background: '#0068FF' }}>
                Z
              </div>
              <div>
                <div className="font-medium" style={{ color: 'inherit' }}>Zalo OA</div>
                <div className="text-xs" style={{ color: '#7A6B5A' }}>Hoàng Vy Hotel</div>
              </div>
            </a>
          </div>

          {/* Map mini */}
          <div className="mt-6 map-container" style={{ height: '120px' }}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3875.5!2d109.2237!3d13.7765!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTPCsDQ2JzM1LjQiTiAxMDnCsDEzJzI1LjMiRQ!5e0!3m2!1svi!2svn!4v1234567890"
              title="Bản đồ Hoàng Vy Hotel Quy Nhơn"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="rounded-xl"
              style={{ width: '100%', height: '120px', border: 0, opacity: 0.85 }}
            />
          </div>
        </AccordionCol>
      </div>
      {/* Bottom bar */}
      <div className="border-t px-4 md:px-8 py-5" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
        <div className="max-w-content mx-auto flex flex-col md:flex-row justify-between items-center gap-3 text-xs" style={{ color: '#7A6B5A' }}>
          <p>© 2026 Hoàng Vy Hotel Quy Nhơn. All rights reserved.</p>
          <p>Thiết kế &amp; phát triển bởi <span style={{ color: 'var(--primary-light)' }}>Hoàng Vy</span></p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition-colors">Chính sách</a>
            <a href="#" className="hover:text-white transition-colors">Điều khoản</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
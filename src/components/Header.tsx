'use client';

import React, { useState, useEffect, useCallback } from 'react';

import AppLogo from '@/components/ui/AppLogo';

const navLinks = [
  { label: 'Phòng nghỉ & Giá', href: '#rooms' },
  { label: 'Tiện ích', href: '#amenities' },
  { label: 'Đặt phòng', href: '#booking' },
  { label: 'Liên hệ', href: '#contact' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60);

      const sections = ['rooms', 'amenities', 'pricing', 'booking', 'contact'];
      let current = '';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            current = id;
            break;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = useCallback((href: string) => {
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setMobileOpen(false);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-[0_2px_20px_rgba(44,24,16,0.08)] py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-content mx-auto px-4 md:px-8 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2"
            aria-label="Về đầu trang"
          >
            <AppLogo size={36} />
            <div className="flex flex-col leading-tight">
              <span
                className="font-display font-medium text-base"
                style={{ color: isScrolled ? 'var(--primary)' : '#ffffff', fontFamily: 'var(--font-display)' }}
              >
                Hoàng Vy
              </span>
              <span
                className="text-[10px] font-body tracking-widest uppercase"
                style={{ color: isScrolled ? 'var(--muted)' : 'rgba(255,255,255,0.85)' }}
              >
                Hotel Quy Nhơn
              </span>
            </div>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className={`nav-link text-sm font-body font-medium transition-colors duration-300 ${
                  activeSection === link.href.replace('#', '')
                    ? 'active text-primary'
                    : isScrolled
                    ? 'text-foreground hover:text-primary'
                    : 'text-white/90 hover:text-white'
                }`}
                style={{ color: activeSection === link.href.replace('#', '') ? 'var(--primary)' : undefined }}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* CTA + Mobile */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => scrollTo('#booking')}
              className="hidden md:flex btn-primary items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white"
            >
              <span>Đặt Phòng Ngay</span>
            </button>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(true)}
              className="md:hidden flex flex-col gap-1.5 p-3 -mr-1 rounded-xl"
              aria-label="Mở menu"
            >
              <span className="w-6 h-0.5 rounded-full transition-all" style={{ background: isScrolled ? 'var(--foreground)' : '#ffffff' }} />
              <span className="w-4 h-0.5 rounded-full transition-all" style={{ background: isScrolled ? 'var(--foreground)' : '#ffffff' }} />
              <span className="w-6 h-0.5 rounded-full transition-all" style={{ background: isScrolled ? 'var(--foreground)' : '#ffffff' }} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-[200] flex flex-col justify-center items-center transition-all duration-300 ${
          mobileOpen ? 'open opacity-100 pointer-events-auto' : 'closed opacity-0 pointer-events-none'
        }`}
        style={{ background: 'var(--bg-dark)' }}
      >
        <button
          onClick={() => setMobileOpen(false)}
          className="absolute top-5 right-5 text-white w-12 h-12 flex items-center justify-center rounded-full"
          style={{ background: 'rgba(255,255,255,0.1)' }}
          aria-label="Đóng menu"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round">
            <path d="M1 1l16 16M17 1L1 17" />
          </svg>
        </button>

        <div className="flex flex-col items-center gap-2 w-full px-8">
          <span className="font-display italic text-2xl mb-8" style={{ color: 'var(--primary-light)' }}>
            Hoàng Vy Hotel
          </span>
          {navLinks.map((link, i) => (
            <button
              key={link.href}
              onClick={() => scrollTo(link.href)}
              className="text-2xl font-display font-light text-white/70 hover:text-white active:text-white transition-colors py-4 w-full text-center border-b border-white/10"
              style={{ animationDelay: `${i * 80}ms`, minHeight: '60px' }}
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => scrollTo('#booking')}
            className="btn-primary mt-8 px-8 py-4 rounded-full text-base font-semibold text-white w-full"
            style={{ minHeight: '56px' }}
          >
            <span>Đặt Phòng Ngay</span>
          </button>
        </div>
      </div>
    </>
  );
}
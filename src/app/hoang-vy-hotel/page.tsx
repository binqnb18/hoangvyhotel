import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from './components/HeroSection';
import GallerySection from './components/GallerySection';
import RoomsSection from './components/RoomsSection';
import AmenitiesSection from './components/AmenitiesSection';
import LocationSection from './components/LocationSection';
import BookingSection from './components/BookingSection';
import ReviewsSection from './components/ReviewsSection';
import FAQSection from './components/FAQSection';
import CTASection from './components/CTASection';
import FloatingButtons from './components/FloatingButtons';
import CookieConsent from './components/CookieConsent';
import FloatingCTA from './components/FloatingCTA';

export default function HoangVyHotelPage() {
  return (
    <main className="min-h-screen" style={{ background: 'var(--bg-cream)' }}>
      <div className="noise-overlay" aria-hidden="true" />
      <Header />
      <HeroSection />
      <GallerySection />
      <RoomsSection />
      <AmenitiesSection />
      <LocationSection />
      <BookingSection />
      <ReviewsSection />
      <FAQSection />
      <CTASection />
      <Footer />
      <FloatingButtons />
      <FloatingCTA />
      <CookieConsent />
    </main>
  );
}
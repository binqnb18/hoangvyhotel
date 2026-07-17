import React from 'react';
import type { Metadata, Viewport } from 'next';
import '../styles/tailwind.css';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#8B6914',
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Hoàng Vy Hotel Quy Nhơn | View Biển Trung Tâm - Giá Từ 300k/Đêm',
  description: 'Khách sạn Hoàng Vy Quy Nhơn – gần biển trung tâm, phòng sạch từ 300k/đêm. Free WiFi, đỗ xe miễn phí, thang máy. Đặt trực tiếp giá tốt, xác nhận 15 phút.',
  alternates: {
    canonical: `${siteUrl}/hoang-vy-hotel`,
  },
  manifest: '/manifest.json',
  openGraph: {
    title: 'Hoàng Vy Hotel Quy Nhơn | Gần Biển – Giá Từ 300k',
    description: 'Phòng sạch từ 300k/đêm, free WiFi, đỗ xe miễn phí. Đặt trực tiếp giá tốt nhất.',
    images: [{ url: '/assets/images/mat-tien-1774244012958.jpg', width: 1200, height: 630, alt: 'Mặt tiền Hoàng Vy Hotel Quy Nhơn' }],
    type: 'website',
    url: `${siteUrl}/hoang-vy-hotel`,
    siteName: 'Hoàng Vy Hotel Quy Nhơn',
    locale: 'vi_VN',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hoàng Vy Hotel Quy Nhơn | Gần Biển – Giá Từ 300k',
    description: 'Phòng sạch từ 300k/đêm, free WiFi, đỗ xe miễn phí. Đặt trực tiếp giá tốt nhất.',
    images: ['/assets/images/mat-tien-1774244012958.jpg'],
  },
  icons: {
    icon: [{ url: '/favicon.ico', type: 'image/x-icon' }],
    apple: [{ url: '/assets/images/app_logo.png' }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="preload"
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,400;0,9..144,500;0,9..144,600;0,9..144,700;1,9..144,300;1,9..144,400;1,9..144,500&family=DM+Sans:wght@300;400;500;600;700&display=swap"
          as="style"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,400;0,9..144,500;0,9..144,600;0,9..144,700;1,9..144,300;1,9..144,400;1,9..144,500&family=DM+Sans:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": ["Hotel", "LocalBusiness"],
              "name": "Hoàng Vy Hotel Quy Nhơn",
              "description": "Khách sạn gần biển trung tâm Quy Nhơn, phòng sạch từ 300.000đ/đêm. Free WiFi, đỗ xe miễn phí, thang máy.",
              "url": "https://hoangvyhotel.com",
              "telephone": "+84868709349",
              "email": "hoangvyhotelquynhon@gmail.com",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "08 Bùi Tư Toàn, khu nội bộ Nguyễn Văn Cừ",
                "addressLocality": "TP. Quy Nhơn",
                "addressRegion": "Bình Định",
                "addressCountry": "VN"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": "13.7765",
                "longitude": "109.2237"
              },
              "priceRange": "300.000đ - 550.000đ",
              "starRating": { "@type": "Rating", "ratingValue": "3" },
              "aggregateRating": {
                "@type": "AggregateRating",
                "ratingValue": "4.8",
                "reviewCount": "100"
              },
              "amenityFeature": [
                { "@type": "LocationFeatureSpecification", "name": "Free WiFi", "value": true },
                { "@type": "LocationFeatureSpecification", "name": "Free Parking", "value": true },
                { "@type": "LocationFeatureSpecification", "name": "Elevator", "value": true },
                { "@type": "LocationFeatureSpecification", "name": "Air Conditioning", "value": true }
              ]
            })
          }}
        />
</head>
      <body>
        {children}
      </body>
    </html>
  );
}
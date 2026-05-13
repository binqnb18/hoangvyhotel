'use client';

import React, { useState, useEffect, useRef } from 'react';

interface FAQItem {
  question: string;
  answer: string;
  icon: string;
}

interface HotelRule {
  icon: string;
  title: string;
  description: string;
}

const faqs: FAQItem[] = [
  {
    icon: '🕐',
    question: 'Giờ check-in và check-out là mấy giờ?',
    answer:
      'Check-in từ 14:00 và check-out trước 12:00 trưa. Nếu bạn đến sớm hoặc muốn trả phòng muộn, vui lòng liên hệ trước để chúng tôi hỗ trợ tùy theo tình trạng phòng. Đặt phòng trực tiếp qua Zalo/điện thoại sẽ được ưu tiên sắp xếp linh hoạt hơn.',
  },
  {
    icon: '💳',
    question: 'Chính sách đặt cọc như thế nào?',
    answer:
      'Khi đặt phòng trực tiếp qua Zalo hoặc điện thoại, bạn không cần đặt cọc trước – chỉ cần xác nhận thông tin là đủ. Đối với đặt phòng nhóm (từ 3 phòng trở lên) hoặc dịp lễ tết, có thể yêu cầu đặt cọc 30% để giữ phòng.',
  },
  {
    icon: '❌',
    question: 'Chính sách hủy phòng như thế nào?',
    answer:
      'Hủy phòng miễn phí trước 48 giờ so với giờ check-in. Hủy trong vòng 48 giờ hoặc không đến (no-show) có thể bị tính phí 1 đêm đầu tiên. Đặt phòng trực tiếp qua chúng tôi sẽ được xem xét linh hoạt hơn so với đặt qua OTA.',
  },
  {
    icon: '🐾',
    question: 'Khách sạn có cho phép mang thú cưng không?',
    answer:
      'Rất tiếc, Hoàng Vy Hotel hiện không nhận thú cưng vào phòng để đảm bảo vệ sinh và sự thoải mái cho tất cả khách lưu trú. Nếu bạn có nhu cầu đặc biệt, vui lòng liên hệ trước để chúng tôi tư vấn thêm.',
  },
  {
    icon: '🅿️',
    question: 'Có chỗ đỗ xe không? Có mất phí không?',
    answer:
      'Hoàng Vy Hotel có bãi đỗ xe miễn phí cho khách lưu trú, bao gồm cả xe máy và ô tô (tùy theo chỗ trống). Vui lòng thông báo trước nếu bạn đi ô tô để chúng tôi sắp xếp phù hợp.',
  },
  {
    icon: '📶',
    question: 'WiFi có mạnh không? Có phí không?',
    answer:
      'WiFi miễn phí tốc độ cao phủ sóng toàn bộ khách sạn, bao gồm tất cả các phòng và khu vực chung. Mật khẩu WiFi sẽ được cung cấp khi check-in. Tốc độ đủ để xem phim, làm việc online và video call.',
  },
  {
    icon: '🍳',
    question: 'Khách sạn có phục vụ bữa sáng không?',
    answer:
      'Hiện tại Hoàng Vy Hotel chưa có dịch vụ bữa sáng tại chỗ. Tuy nhiên, ngay gần khách sạn có rất nhiều quán ăn sáng ngon và giá rẻ: bún bò, bánh mì, cháo, phở... Nhân viên sẽ tư vấn các quán ăn ngon gần nhất cho bạn.',
  },
];

const hotelRules: HotelRule[] = [
  {
    icon: '🪪',
    title: 'Xuất trình giấy tờ tùy thân',
    description: 'Quý khách vui lòng xuất trình Hộ chiếu hoặc CMND để làm thủ tục nhận phòng tại Lễ tân.',
  },
  {
    icon: '🔒',
    title: 'Trách nhiệm tài sản và tiền bạc',
    description: 'Khách sạn chỉ chịu trách nhiệm với những tài sản hoặc tiền được gửi tại quầy Lễ tân.',
  },
  {
    icon: '🚫',
    title: 'Các vật phẩm cấm mang vào phòng',
    description: 'Không mang súng đạn, chất cháy nổ, chất độc hại, chất gây nghiện, vật nuôi hoặc thực phẩm có mùi tanh hôi vào phòng nghỉ.',
  },
  {
    icon: '🛋️',
    title: 'Không di chuyển đồ đạc trong phòng',
    description: 'Không thay đổi, di chuyển đồ đạc trong phòng hoặc từ phòng này sang phòng khác. Tài sản bị mất, hỏng do chủ quan sẽ phải bồi thường 100% giá trị.',
  },
  {
    icon: '🔄',
    title: 'Không đổi phòng khi chưa đăng ký',
    description: 'Xin vui lòng không thay đổi phòng hoặc đưa thêm người vào phòng khi chưa đăng ký trước với Lễ tân.',
  },
  {
    icon: '👥',
    title: 'Khách đến thăm cần thông báo Lễ tân',
    description: 'Nếu có người thân đến thăm, xin quý khách vui lòng liên hệ với Lễ tân để bố trí nơi tiếp đón.',
  },
  {
    icon: '🗝️',
    title: 'Khóa cửa và gửi chìa khóa khi ra ngoài',
    description: 'Khi ra khỏi phòng, Quý khách vui lòng khóa cửa và gửi chìa khóa tại quầy Lễ tân.',
  },
  {
    icon: '🔥',
    title: 'Xử lý khi phát hiện cháy',
    description: 'Nếu phát hiện có hiện tượng cháy, xin khẩn trương thông báo cho người ở khu vực gần nhất và bình tĩnh làm theo chỉ dẫn phòng chống cháy nổ.',
  },
  {
    icon: '⏰',
    title: 'Thời gian trả phòng và phụ phí trả muộn',
    description: 'Thời gian trả phòng là 12:00. Trả phòng muộn hơn sẽ phải thanh toán thêm phụ phí tương ứng. Vui lòng liên hệ Lễ tân nếu cần.',
  },
  {
    icon: '💰',
    title: 'Thanh toán và trả chìa khóa trước khi rời',
    description: 'Trước khi rời khỏi khách sạn, xin Quý khách vui lòng thanh toán toàn bộ các hoá đơn và trả lại chìa khoá phòng cho Lễ tân.',
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [activeTab, setActiveTab] = useState<'faq' | 'rules'>('faq');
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

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="faq"
      ref={sectionRef}
      className="section-padding"
      style={{ background: 'var(--bg-dark)' }}
      aria-label="Câu hỏi thường gặp"
    >
      <div className="max-w-content mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left: Header */}
          <div className={`lg:col-span-4 reveal-up ${isVisible ? 'active' : ''}`}>
            <span
              className="inline-block text-xs font-semibold tracking-widest uppercase mb-4 px-4 py-1.5 rounded-full"
              style={{ background: 'rgba(201,168,76,0.15)', color: 'var(--primary-light)', border: '1px solid rgba(201,168,76,0.25)' }}
            >
              FAQ
            </span>
            <h2
              className="font-display font-light text-white mb-5"
              style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)', letterSpacing: '-0.02em' }}
            >
              Câu Hỏi
              <br />
              <span className="italic" style={{ color: 'var(--primary-light)' }}>Thường Gặp</span>
            </h2>
            <p className="text-sm leading-relaxed mb-8" style={{ color: 'rgba(255,255,255,0.55)' }}>
              Mọi thắc mắc về đặt phòng, tiện ích và chính sách của Hoàng Vy Hotel đều được giải đáp tại đây.
            </p>

            {/* Contact CTA */}
            <div
              className="p-5 rounded-2xl"
              style={{ background: 'rgba(201,168,76,0.08)', border: '1px solid rgba(201,168,76,0.15)' }}
            >
              <p className="text-sm font-semibold text-white mb-1">Còn câu hỏi khác?</p>
              <p className="text-xs mb-4" style={{ color: 'rgba(255,255,255,0.5)' }}>
                Liên hệ trực tiếp để được hỗ trợ ngay
              </p>
              <a
                href="tel:0914058588"
                className="flex items-center gap-2 text-sm font-semibold transition-all hover:opacity-80"
                style={{ color: 'var(--primary-light)' }}
              >
                <span>📞</span>
                <span>0914 058 588</span>
              </a>
            </div>
          </div>

          {/* Right: Tabs + Content */}
          <div className={`lg:col-span-8 reveal-up ${isVisible ? 'active' : ''} delay-200`}>
            {/* Tab Switcher */}
            <div
              className="flex rounded-2xl p-1 mb-6"
              style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}
            >
              <button
                onClick={() => setActiveTab('faq')}
                className="flex-1 py-2.5 px-4 rounded-xl text-sm font-semibold transition-all duration-300"
                style={{
                  background: activeTab === 'faq' ? 'rgba(201,168,76,0.15)' : 'transparent',
                  color: activeTab === 'faq' ? 'var(--primary-light)' : 'rgba(255,255,255,0.5)',
                  border: activeTab === 'faq' ? '1px solid rgba(201,168,76,0.3)' : '1px solid transparent',
                }}
              >
                💬 Câu hỏi thường gặp
              </button>
              <button
                onClick={() => setActiveTab('rules')}
                className="flex-1 py-2.5 px-4 rounded-xl text-sm font-semibold transition-all duration-300"
                style={{
                  background: activeTab === 'rules' ? 'rgba(201,168,76,0.15)' : 'transparent',
                  color: activeTab === 'rules' ? 'var(--primary-light)' : 'rgba(255,255,255,0.5)',
                  border: activeTab === 'rules' ? '1px solid rgba(201,168,76,0.3)' : '1px solid transparent',
                }}
              >
                📋 Nội quy khách sạn
              </button>
            </div>

            {/* Tab 1: FAQ Accordion */}
            {activeTab === 'faq' && (
              <div className="space-y-3">
                {faqs.map((faq, i) => (
                  <div
                    key={i}
                    className="rounded-2xl overflow-hidden transition-all duration-300"
                    style={{
                      background: openIndex === i ? 'rgba(201,168,76,0.08)' : 'rgba(255,255,255,0.04)',
                      border: openIndex === i ? '1px solid rgba(201,168,76,0.25)' : '1px solid rgba(255,255,255,0.07)',
                    }}
                  >
                    <button
                      onClick={() => toggle(i)}
                      className="w-full flex items-center gap-3 sm:gap-4 p-4 sm:p-5 text-left focus:outline-none focus:ring-2 focus:ring-inset"
                      style={{ color: 'white', minHeight: '60px' }}
                      aria-expanded={openIndex === i}
                      aria-controls={`faq-answer-${i}`}
                    >
                      <span className="text-xl flex-shrink-0">{faq.icon}</span>
                      <span
                        className="flex-1 text-sm font-semibold leading-snug"
                        style={{ color: openIndex === i ? 'var(--primary-light)' : 'rgba(255,255,255,0.9)' }}
                      >
                        {faq.question}
                      </span>
                      <span
                        className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300"
                        style={{
                          background: openIndex === i ? 'rgba(201,168,76,0.2)' : 'rgba(255,255,255,0.07)',
                          transform: openIndex === i ? 'rotate(45deg)' : 'rotate(0deg)',
                          color: openIndex === i ? 'var(--primary-light)' : 'rgba(255,255,255,0.5)',
                        }}
                        aria-hidden="true"
                      >
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M6 1v10M1 6h10" />
                        </svg>
                      </span>
                    </button>

                    <div
                      id={`faq-answer-${i}`}
                      role="region"
                      style={{
                        maxHeight: openIndex === i ? '400px' : '0',
                        overflow: 'hidden',
                        transition: 'max-height 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                      }}
                    >
                      <div className="px-4 pb-5 sm:px-5 sm:pl-16 pl-10">
                        <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.6)' }}>
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Tab 2: Hotel Rules List */}
            {activeTab === 'rules' && (
              <div className="space-y-3">
                {hotelRules.map((rule, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-4 p-4 sm:p-5 rounded-2xl"
                    style={{
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.07)',
                    }}
                  >
                    <span className="text-xl flex-shrink-0 mt-0.5">{rule.icon}</span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span
                          className="text-xs font-bold px-2 py-0.5 rounded-full"
                          style={{ background: 'rgba(201,168,76,0.15)', color: 'var(--primary-light)' }}
                        >
                          {i + 1}
                        </span>
                        <p className="text-sm font-semibold" style={{ color: 'rgba(255,255,255,0.9)' }}>
                          {rule.title}
                        </p>
                      </div>
                      <p className="text-xs leading-relaxed" style={{ color: 'rgba(255,255,255,0.55)' }}>
                        {rule.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

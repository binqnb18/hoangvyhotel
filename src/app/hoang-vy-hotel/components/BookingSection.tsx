'use client';

import React, { useEffect, useRef, useState } from 'react';

const roomOptions = [
  { value: '', label: 'Chọn loại phòng', price: 0 },
  { value: 'single', label: 'Phòng Đơn (Superior)', price: 250000 },
  { value: 'twin', label: 'Phòng Đôi Nhỏ (Twin Bed)', price: 350000 },
  { value: 'king', label: 'Phòng Đôi Lớn (King Bed)', price: 450000 },
];

const quickContacts = [
  {
    icon: '📞',
    label: 'Gọi ngay',
    sub: '0868 709 349',
    href: 'tel:0868709349',
    bg: '#FEF3C7',
    border: '#F59E0B',
    color: '#92400E',
    btnBg: '#F59E0B',
    btnText: 'Gọi ngay',
  },
  {
    icon: '💬',
    label: 'Chat Zalo',
    sub: 'Phản hồi nhanh',
    href: 'https://zalo.me/0868709349',
    bg: '#EFF6FF',
    border: '#3B82F6',
    color: '#1E40AF',
    btnBg: '#0068FF',
    btnText: 'Mở Zalo',
  },
  {
    icon: '💭',
    label: 'Nhắn Messenger',
    sub: 'Facebook chat',
    href: 'https://m.me/100086543192676',
    bg: '#EFF6FF',
    border: '#6366F1',
    color: '#3730A3',
    btnBg: '#0084FF',
    btnText: 'Mở Messenger',
  },
];

const steps = [
  { num: '01', title: 'Chọn ngày & loại phòng', desc: 'Điền form hoặc liên hệ trực tiếp qua Zalo/điện thoại' },
  { num: '02', title: 'Xác nhận trong 15 phút', desc: 'Chúng tôi kiểm tra phòng trống và xác nhận với bạn' },
  { num: '03', title: 'Check-in & tận hưởng', desc: 'Đến nhận phòng, thoải mái nghỉ ngơi bên biển Quy Nhơn' },
];

const benefits = [
  { icon: '💰', text: 'Giá tốt hơn Booking.com, Agoda' },
  { icon: '🚫', text: 'Không mất phí dịch vụ' },
  { icon: '🕐', text: 'Nhận/trả phòng linh hoạt' },
];

const MONTHS_VI = ['Tháng 1','Tháng 2','Tháng 3','Tháng 4','Tháng 5','Tháng 6','Tháng 7','Tháng 8','Tháng 9','Tháng 10','Tháng 11','Tháng 12'];
const DAYS_VI = ['CN','T2','T3','T4','T5','T6','T7'];

function formatDate(dateStr: string): string {
  if (!dateStr) return '';
  const [y, m, d] = dateStr.split('-');
  return `${d}/${m}/${y}`;
}

function toDateStr(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  let d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

interface CalendarPickerProps {
  value: string;
  onChange: (val: string) => void;
  minDate?: string;
  placeholder: string;
  label: string;
  error?: string;
}

function CalendarPicker({ value, onChange, minDate, placeholder, label, error }: CalendarPickerProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const today = new Date();
  const initDate = value ? new Date(value + 'T00:00:00') : today;
  const [viewYear, setViewYear] = useState(initDate.getFullYear());
  const [viewMonth, setViewMonth] = useState(initDate.getMonth());

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    if (open) document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [open]);

  const minDateObj = minDate ? new Date(minDate + 'T00:00:00') : today;

  const firstDay = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

  const cells: (number | null)[] = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  function prevMonth() {
    if (viewMonth === 0) { setViewMonth(11); setViewYear(y => y - 1); }
    else setViewMonth(m => m - 1);
  }
  function nextMonth() {
    if (viewMonth === 11) { setViewMonth(0); setViewYear(y => y + 1); }
    else setViewMonth(m => m + 1);
  }

  function selectDay(d: number) {
    const selected = new Date(viewYear, viewMonth, d);
    onChange(toDateStr(selected));
    setOpen(false);
  }

  function isDisabled(d: number) {
    const date = new Date(viewYear, viewMonth, d);
    return date < minDateObj;
  }

  function isSelected(d: number) {
    if (!value) return false;
    const date = new Date(viewYear, viewMonth, d);
    return toDateStr(date) === value;
  }

  return (
    <div ref={ref} className="relative">
      <label className="block text-xs font-semibold tracking-wider uppercase mb-2" style={{ color: 'var(--muted)' }}>
        {label}
      </label>
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        className="form-input w-full text-left flex items-center justify-between"
        style={{
          borderColor: error ? '#EF4444' : undefined,
          color: value ? 'var(--foreground)' : 'var(--muted)',
        }}
      >
        <span>{value ? formatDate(value) : placeholder}</span>
        <span style={{ color: 'var(--primary)' }}>📅</span>
      </button>
      {error && <p className="text-xs mt-1" style={{ color: '#EF4444' }}>{error}</p>}

      {open && (
        <div
          className="absolute z-50 mt-2 rounded-2xl border bg-white shadow-xl"
          style={{ borderColor: 'var(--border)', minWidth: '280px', left: 0 }}
        >
          {/* Month nav */}
          <div className="flex items-center justify-between px-4 py-3 border-b" style={{ borderColor: 'var(--border)' }}>
            <button type="button" onClick={prevMonth} className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors text-sm font-bold" style={{ color: 'var(--foreground)' }}>‹</button>
            <span className="text-sm font-semibold" style={{ color: 'var(--foreground)' }}>
              {MONTHS_VI[viewMonth]} {viewYear}
            </span>
            <button type="button" onClick={nextMonth} className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors text-sm font-bold" style={{ color: 'var(--foreground)' }}>›</button>
          </div>
          {/* Day headers */}
          <div className="grid grid-cols-7 px-3 pt-2">
            {DAYS_VI.map(d => (
              <div key={d} className="text-center text-xs font-semibold py-1" style={{ color: 'var(--muted)' }}>{d}</div>
            ))}
          </div>
          {/* Days */}
          <div className="grid grid-cols-7 px-3 pb-3 gap-y-1">
            {cells.map((d, i) => (
              <div key={i} className="flex items-center justify-center">
                {d ? (
                  <button
                    type="button"
                    disabled={isDisabled(d)}
                    onClick={() => selectDay(d)}
                    className="w-8 h-8 rounded-full text-xs font-medium transition-all duration-150"
                    style={
                      isSelected(d)
                        ? { background: 'linear-gradient(135deg, #8B6914, #C9A84C)', color: 'white' }
                        : isDisabled(d)
                        ? { color: '#D1D5DB', cursor: 'not-allowed' }
                        : { color: 'var(--foreground)', cursor: 'pointer' }
                    }
                    onMouseEnter={e => { if (!isDisabled(d) && !isSelected(d)) (e.currentTarget as HTMLButtonElement).style.background = 'rgba(139,105,20,0.1)'; }}
                    onMouseLeave={e => { if (!isSelected(d)) (e.currentTarget as HTMLButtonElement).style.background = 'transparent'; }}
                  >
                    {d}
                  </button>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  checkin?: string;
  checkout?: string;
  roomType?: string;
}

function validatePhone(phone: string): boolean {
  return /^(0|\+84)[0-9]{9,10}$/.test(phone.replace(/\s/g, ''));
}

function validateEmail(email: string): boolean {
  return !email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export default function BookingSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const honeypotRef = useRef<HTMLInputElement>(null);
  const [visible, setVisible] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [mobileStep, setMobileStep] = useState<1 | 2>(1);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    checkin: '',
    checkout: '',
    roomType: '',
    quantity: '1',
    note: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // Calculate nights and total price
  const nights = (() => {
    if (!form.checkin || !form.checkout) return 0;
    const a = new Date(form.checkin + 'T00:00:00');
    const b = new Date(form.checkout + 'T00:00:00');
    const diff = Math.round((b.getTime() - a.getTime()) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 0;
  })();

  const pricePerNight = roomOptions.find(r => r.value === form.roomType)?.price ?? 0;
  const totalPrice = nights * pricePerNight * parseInt(form.quantity || '1');

  function formatPrice(n: number): string {
    return n.toLocaleString('vi-VN') + 'đ';
  }

  // Real-time validation
  function validateField(name: string, value: string): string {
    switch (name) {
      case 'name':
        if (value.trim().length < 2) return 'Vui lòng nhập họ tên (ít nhất 2 ký tự)';
        if (value.trim().length > 120) return 'Họ tên quá dài (tối đa 120 ký tự)';
        return '';
      case 'phone':
        if (!value.trim()) return 'Vui lòng nhập số điện thoại';
        if (!validatePhone(value)) return 'Số điện thoại không hợp lệ (VD: 0912 345 678)';
        return '';
      case 'email':
        return !validateEmail(value) ? 'Email không hợp lệ' : '';
      case 'checkin':
        return !value ? 'Vui lòng chọn ngày nhận phòng' : '';
      case 'checkout': {
        if (!value) return 'Vui lòng chọn ngày trả phòng';
        if (form.checkin && value <= form.checkin) return 'Ngày trả phòng phải sau ngày nhận phòng';
        return '';
      }
      case 'roomType':
        return !value ? 'Vui lòng chọn loại phòng' : '';
      default:
        return '';
    }
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (touched[name]) {
      setErrors(prev => ({ ...prev, [name]: validateField(name, value) }));
    }
    // Also re-validate checkout when checkin changes
    if (name === 'checkin' && touched['checkout'] && form.checkout) {
      setErrors(prev => ({ ...prev, checkout: form.checkout <= value ? 'Ngày trả phòng phải sau ngày nhận phòng' : '' }));
    }
  };

  const handleDateChange = (field: 'checkin' | 'checkout', val: string) => {
    setForm(prev => ({ ...prev, [field]: val }));
    setTouched(prev => ({ ...prev, [field]: true }));
    setErrors(prev => ({ ...prev, [field]: validateField(field, val) }));
    if (field === 'checkin' && touched['checkout'] && form.checkout) {
      setErrors(prev => ({ ...prev, checkout: form.checkout <= val ? 'Ngày trả phòng phải sau ngày nhận phòng' : '' }));
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    setErrors(prev => ({ ...prev, [name]: validateField(name, value) }));
  };

  // Validate step 1 fields for mobile
  function validateStep1(): boolean {
    const step1Fields = ['checkin', 'checkout', 'roomType'];
    const newErrors: FormErrors = { ...errors };
    let valid = true;
    const newTouched: Record<string, boolean> = { ...touched };
    step1Fields.forEach(f => {
      newTouched[f] = true;
      const err = validateField(f, form[f as keyof typeof form]);
      (newErrors as Record<string, string>)[f] = err;
      if (err) valid = false;
    });
    setTouched(newTouched);
    setErrors(newErrors);
    return valid;
  }

  function validateAll(): boolean {
    const allFields = ['name', 'phone', 'email', 'checkin', 'checkout', 'roomType'];
    const newErrors: FormErrors = {};
    const newTouched: Record<string, boolean> = {};
    let valid = true;
    allFields.forEach(f => {
      newTouched[f] = true;
      const err = validateField(f, form[f as keyof typeof form]);
      (newErrors as Record<string, string>)[f] = err;
      if (err) valid = false;
    });
    setTouched(newTouched);
    setErrors(newErrors);
    return valid;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateAll()) return;
    setLoading(true);
    setSubmitError(null);

    try {
      const response = await fetch('/api/send-booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          phone: form.phone,
          email: form.email,
          checkin: form.checkin,
          checkout: form.checkout,
          roomType: form.roomType,
          quantity: form.quantity,
          note: form.note,
          nights,
          totalPrice,
          _facility: honeypotRef.current?.value ?? '',
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        const msg =
          typeof data.error === 'string'
            ? data.error
            : 'Không gửi được yêu cầu. Vui lòng thử lại hoặc gọi 0868 709 349.';
        setSubmitError(msg);
        console.error('Booking email error:', data);
        setLoading(false);
        return;
      }

      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 4000);
    } catch (err) {
      console.error('Failed to send booking email:', err);
      setSubmitError('Lỗi kết nối. Kiểm tra mạng hoặc gọi hotline.');
    }

    setLoading(false);
  };

  const handleNextStep = () => {
    if (validateStep1()) setMobileStep(2);
  };

  // Form field input component
  const inputClass = (field: string) =>
    `form-input w-full${touched[field] && errors[field as keyof FormErrors] ? ' border-red-400' : ''}`;

  return (
    <section
      ref={sectionRef}
      id="booking"
      className="section-padding below-fold"
      style={{ background: 'var(--bg-cream)' }}
    >
      <div className="max-w-content mx-auto">
        {/* Header */}
        <div className={`text-center mb-12 reveal-up ${visible ? 'active' : ''}`}>
          <span
            className="inline-block text-xs font-semibold tracking-[0.3em] uppercase mb-4"
            style={{ color: 'var(--primary)' }}
          >
            05 / Đặt phòng
          </span>
          <h2
            className="font-display font-light text-display mb-4"
            style={{ color: 'var(--foreground)' }}
          >
            Đặt phòng trực tiếp –
            <br />
            <span className="italic" style={{ color: 'var(--primary)' }}>
              Giá tốt nhất, xác nhận nhanh
            </span>
          </h2>
          <p className="text-sm max-w-xl mx-auto leading-relaxed" style={{ color: 'var(--muted)' }}>
            Điền thông tin bên dưới hoặc liên hệ qua Zalo, điện thoại. Chúng tôi xác nhận trong vòng 15 phút.
          </p>
        </div>

        {/* Quick Contact Cards */}
        <div className={`reveal-up ${visible ? 'active' : ''} delay-100 mb-10 md:mb-12`}>
          <div className="flex gap-2 sm:hidden">
            {quickContacts.map((c, i) => (
              <a
                key={i}
                href={c.href}
                target={c.href.startsWith('http') ? '_blank' : undefined}
                rel={c.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="flex-1 flex flex-col items-center justify-center gap-1 py-3 px-2 rounded-2xl border transition-all duration-200 active:scale-95"
                style={{ background: c.bg, borderColor: c.border + '50', minHeight: '64px' }}
              >
                <span className="text-xl">{c.icon}</span>
                <span className="text-xs font-semibold leading-tight text-center" style={{ color: c.color }}>
                  {c.label}
                </span>
              </a>
            ))}
          </div>
          <div className="hidden sm:grid grid-cols-3 gap-3">
            {quickContacts.map((c, i) => (
              <a
                key={i}
                href={c.href}
                target={c.href.startsWith('http') ? '_blank' : undefined}
                rel={c.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="flex items-center gap-3 p-4 rounded-2xl border transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1 active:scale-95"
                style={{ background: c.bg, borderColor: c.border + '50', minHeight: '72px' }}
              >
                <div className="text-2xl flex-shrink-0">{c.icon}</div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-sm mb-0.5 truncate" style={{ color: c.color }}>
                    {c.label}
                  </div>
                  <div className="text-xs truncate" style={{ color: c.color + 'AA' }}>
                    {c.sub}
                  </div>
                </div>
                <span
                  className="text-xs font-semibold px-2.5 py-1.5 rounded-full text-white flex-shrink-0"
                  style={{ background: c.btnBg }}
                >
                  {c.btnText}
                </span>
              </a>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Booking Form */}
          <div className={`lg:col-span-3 reveal-up ${visible ? 'active' : ''} delay-200`}>
            <div
              className="bg-white rounded-3xl p-6 md:p-8 border"
              style={{ borderColor: 'var(--border)', boxShadow: 'var(--shadow-card)' }}
            >
              <h3
                className="font-display text-xl font-medium mb-6"
                style={{ color: 'var(--foreground)' }}
              >
                Gửi yêu cầu đặt phòng
              </h3>

              {submitted ? (
                <div className="py-8 px-2">
                  {/* Success icon */}
                  <div className="flex justify-center mb-5">
                    <div
                      className="w-20 h-20 rounded-full flex items-center justify-center text-4xl"
                      style={{ background: 'linear-gradient(135deg, #D1FAE5, #A7F3D0)' }}
                    >
                      ✅
                    </div>
                  </div>

                  {/* Main message */}
                  <div className="text-center mb-6">
                    <h3
                      className="font-display text-2xl font-medium mb-3"
                      style={{ color: 'var(--foreground)' }}
                    >
                      Đặt phòng thành công!
                    </h3>
                    <p
                      className="text-base font-semibold mb-2"
                      style={{ color: '#065F46' }}
                    >
                      Chúng tôi đã nhận yêu cầu của bạn.
                    </p>
                    <p className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
                      Nhân viên sẽ liên hệ lại qua số điện thoại của bạn
                      <br />
                      <strong style={{ color: 'var(--foreground)' }}>trong vòng 15 phút</strong> để xác nhận phòng.
                    </p>
                  </div>

                  {/* Info box */}
                  <div
                    className="rounded-2xl p-4 mb-6 border"
                    style={{ background: '#F0FDF4', borderColor: '#86EFAC' }}
                  >
                    <div className="flex items-start gap-3">
                      <span className="text-xl flex-shrink-0 mt-0.5">📞</span>
                      <div>
                        <p className="text-sm font-semibold mb-1" style={{ color: '#065F46' }}>
                          Cần hỗ trợ ngay?
                        </p>
                        <p className="text-sm" style={{ color: '#047857' }}>
                          Gọi trực tiếp:{' '}
                          <a
                            href="tel:0868709349"
                            className="font-bold underline"
                            style={{ color: '#065F46' }}
                          >
                            0868 709 349
                          </a>
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Reset button */}
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setSubmitError(null);
                      setForm({ name: '', phone: '', email: '', checkin: '', checkout: '', roomType: '', quantity: '1', note: '' });
                      setErrors({});
                      setTouched({});
                      setMobileStep(1);
                      if (honeypotRef.current) honeypotRef.current.value = '';
                    }}
                    className="w-full py-3 rounded-2xl text-sm font-semibold border transition-all duration-200 hover:shadow-md"
                    style={{ borderColor: 'var(--border)', color: 'var(--muted)', background: 'white' }}
                  >
                    Đặt thêm phòng khác
                  </button>
                </div>
              ) : (
                <>
                  {/* Mobile step indicator */}
                  <div className="flex items-center gap-3 mb-6 sm:hidden">
                    <div className="flex items-center gap-2 flex-1">
                      <div
                        className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold"
                        style={mobileStep === 1
                          ? { background: 'linear-gradient(135deg, #8B6914, #C9A84C)', color: 'white' }
                          : { background: '#D1FAE5', color: '#065F46' }}
                      >
                        {mobileStep > 1 ? '✓' : '1'}
                      </div>
                      <span className="text-xs font-medium" style={{ color: mobileStep === 1 ? 'var(--primary)' : '#065F46' }}>
                        Phòng & Ngày
                      </span>
                    </div>
                    <div className="flex-1 h-px" style={{ background: mobileStep === 2 ? 'var(--primary)' : 'var(--border)' }} />
                    <div className="flex items-center gap-2 flex-1 justify-end">
                      <div
                        className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold"
                        style={mobileStep === 2
                          ? { background: 'linear-gradient(135deg, #8B6914, #C9A84C)', color: 'white' }
                          : { background: 'var(--border)', color: 'var(--muted)' }}
                      >
                        2
                      </div>
                      <span className="text-xs font-medium" style={{ color: mobileStep === 2 ? 'var(--primary)' : 'var(--muted)' }}>
                        Liên hệ
                      </span>
                    </div>
                  </div>

                  <form onSubmit={handleSubmit} className="relative space-y-5" noValidate>
                    {/* Honeypot: bot hay điền — người không thấy */}
                    <div
                      className="absolute -left-[10000px] top-auto h-0 w-0 overflow-hidden opacity-0"
                      aria-hidden="true"
                    >
                      <label htmlFor="booking-facility-hp">Công ty</label>
                      <input
                        ref={honeypotRef}
                        id="booking-facility-hp"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        defaultValue=""
                      />
                    </div>
                    {/* STEP 1: Room type + dates (always visible on desktop, step 1 on mobile) */}
                    <div className={mobileStep === 2 ? 'hidden sm:block' : 'block'}>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <CalendarPicker
                            label="Ngày nhận phòng *"
                            placeholder="Chọn ngày"
                            value={form.checkin}
                            onChange={val => handleDateChange('checkin', val)}
                            minDate={toDateStr(new Date())}
                            error={touched.checkin ? errors.checkin : undefined}
                          />
                        </div>
                        <div>
                          <CalendarPicker
                            label="Ngày trả phòng *"
                            placeholder="Chọn ngày"
                            value={form.checkout}
                            onChange={val => handleDateChange('checkout', val)}
                            minDate={form.checkin || toDateStr(new Date())}
                            error={touched.checkout ? errors.checkout : undefined}
                          />
                        </div>
                      </div>

                      {/* Nights + price summary */}
                      {nights > 0 && pricePerNight > 0 && (
                        <div
                          className="mt-3 px-4 py-3 rounded-xl flex items-center justify-between text-sm"
                          style={{ background: 'rgba(139,105,20,0.08)', border: '1px solid rgba(139,105,20,0.2)' }}
                        >
                          <span style={{ color: 'var(--foreground)' }}>
                            🌙 <strong>{nights}</strong> đêm × {formatPrice(pricePerNight)} × {form.quantity} phòng
                          </span>
                          <span className="font-bold" style={{ color: 'var(--primary)' }}>
                            {formatPrice(totalPrice)}
                          </span>
                        </div>
                      )}
                      {nights > 0 && !pricePerNight && (
                        <div
                          className="mt-3 px-4 py-3 rounded-xl text-sm"
                          style={{ background: 'rgba(139,105,20,0.08)', border: '1px solid rgba(139,105,20,0.2)', color: 'var(--muted)' }}
                        >
                          🌙 <strong>{nights}</strong> đêm — Chọn loại phòng để xem giá
                        </div>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-5">
                        <div>
                          <label className="block text-xs font-semibold tracking-wider uppercase mb-2" style={{ color: 'var(--muted)' }}>
                            Loại phòng *
                          </label>
                          <select
                            name="roomType"
                            required
                            value={form.roomType}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            className={inputClass('roomType')}
                            style={{ cursor: 'pointer', borderColor: touched.roomType && errors.roomType ? '#EF4444' : undefined }}
                          >
                            {roomOptions.map((o) => (
                              <option key={o.value} value={o.value}>{o.label}{o.price ? ` – ${formatPrice(o.price)}/đêm` : ''}</option>
                            ))}
                          </select>
                          {touched.roomType && errors.roomType && (
                            <p className="text-xs mt-1" style={{ color: '#EF4444' }}>{errors.roomType}</p>
                          )}
                        </div>
                        <div>
                          <label className="block text-xs font-semibold tracking-wider uppercase mb-2" style={{ color: 'var(--muted)' }}>
                            Số lượng phòng *
                          </label>
                          <select
                            name="quantity"
                            value={form.quantity}
                            onChange={handleChange}
                            className="form-input"
                            style={{ cursor: 'pointer' }}
                          >
                            {[1, 2, 3, 4, 5].map((n) => (
                              <option key={n} value={n}>{n} phòng</option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {/* Mobile: Next button */}
                      <button
                        type="button"
                        onClick={handleNextStep}
                        className="btn-primary w-full py-3.5 rounded-2xl text-base font-semibold text-white mt-5 sm:hidden"
                      >
                        Tiếp theo: Thông tin liên hệ →
                      </button>
                    </div>

                    {/* STEP 2: Contact info (always visible on desktop, step 2 on mobile) */}
                    <div className={mobileStep === 1 ? 'hidden sm:block' : 'block'}>
                      {/* Mobile back button */}
                      <button
                        type="button"
                        onClick={() => setMobileStep(1)}
                        className="flex items-center gap-1 text-sm font-medium mb-4 sm:hidden"
                        style={{ color: 'var(--primary)' }}
                      >
                        ← Quay lại
                      </button>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-xs font-semibold tracking-wider uppercase mb-2" style={{ color: 'var(--muted)' }}>
                            Họ và tên *
                          </label>
                          <input
                            name="name"
                            type="text"
                            placeholder="Nguyễn Văn A"
                            maxLength={120}
                            value={form.name}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            className={inputClass('name')}
                            style={{ borderColor: touched.name && errors.name ? '#EF4444' : undefined }}
                          />
                          {touched.name && errors.name && (
                            <p className="text-xs mt-1" style={{ color: '#EF4444' }}>{errors.name}</p>
                          )}
                        </div>
                        <div>
                          <label className="block text-xs font-semibold tracking-wider uppercase mb-2" style={{ color: 'var(--muted)' }}>
                            Số điện thoại / Zalo *
                          </label>
                          <input
                            name="phone"
                            type="tel"
                            placeholder="0912 345 678"
                            value={form.phone}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            className={inputClass('phone')}
                            style={{ borderColor: touched.phone && errors.phone ? '#EF4444' : undefined }}
                          />
                          {touched.phone && errors.phone && (
                            <p className="text-xs mt-1" style={{ color: '#EF4444' }}>{errors.phone}</p>
                          )}
                        </div>
                      </div>

                      <div className="mt-5">
                        <label className="block text-xs font-semibold tracking-wider uppercase mb-2" style={{ color: 'var(--muted)' }}>
                          Email
                        </label>
                        <input
                          name="email"
                          type="email"
                          placeholder="email@example.com"
                          value={form.email}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          className={inputClass('email')}
                          style={{ borderColor: touched.email && errors.email ? '#EF4444' : undefined }}
                        />
                        {touched.email && errors.email && (
                          <p className="text-xs mt-1" style={{ color: '#EF4444' }}>{errors.email}</p>
                        )}
                      </div>

                      {submitError && (
                        <div
                          className="rounded-xl px-4 py-3 text-sm"
                          style={{ background: '#FEF2F2', border: '1px solid #FECACA', color: '#991B1B' }}
                          role="alert"
                        >
                          {submitError}
                        </div>
                      )}

                      <div className="mt-5">
                        <label className="block text-xs font-semibold tracking-wider uppercase mb-2" style={{ color: 'var(--muted)' }}>
                          Yêu cầu đặc biệt
                        </label>
                        <textarea
                          name="note"
                          rows={3}
                          maxLength={2000}
                          placeholder="Phòng tầng cao, giường extra, giờ check-in sớm..."
                          value={form.note}
                          onChange={handleChange}
                          className="form-input resize-none"
                          style={{ borderBottom: '1.5px solid var(--border)', paddingTop: '8px' }}
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={loading}
                        className="btn-primary w-full py-4 rounded-2xl text-base font-semibold text-white mt-5 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                      >
                        {loading ? (
                          <>
                            <svg className="animate-spin w-5 h-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                            </svg>
                            <span>Đang gửi...</span>
                          </>
                        ) : (
                          <span>Gửi yêu cầu đặt phòng →</span>
                        )}
                      </button>

                      <p className="text-center text-xs mt-3" style={{ color: 'var(--muted)' }}>
                        ✅ Xác nhận 15 phút &nbsp;•&nbsp; 🚫 Không đặt cọc &nbsp;•&nbsp; 🔓 Hủy miễn phí trước 48 giờ
                      </p>
                    </div>
                  </form>
                </>
              )}
            </div>
          </div>

          {/* Right side: Steps + Benefits */}
          <div className={`lg:col-span-2 space-y-8 reveal-up ${visible ? 'active' : ''} delay-300`}>
            <div>
              <h3 className="font-display text-lg font-medium mb-5" style={{ color: 'var(--foreground)' }}>
                Quy trình đặt phòng
              </h3>
              <div className="space-y-4">
                {steps.map((step, i) => (
                  <div key={i} className="flex gap-4 items-start">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 font-body"
                      style={{ background: 'linear-gradient(135deg, #8B6914, #C9A84C)', color: 'white' }}
                    >
                      {step.num}
                    </div>
                    <div>
                      <p className="font-semibold text-sm mb-0.5" style={{ color: 'var(--foreground)' }}>{step.title}</p>
                      <p className="text-xs leading-relaxed" style={{ color: 'var(--muted)' }}>{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div
              className="rounded-2xl p-5 border"
              style={{
                background: 'linear-gradient(135deg, rgba(139,105,20,0.06), rgba(201,168,76,0.04))',
                borderColor: 'rgba(139,105,20,0.2)',
              }}
            >
              <h3 className="font-display text-base font-medium mb-4" style={{ color: 'var(--foreground)' }}>
                Ưu đãi đặt trực tiếp
              </h3>
              <ul className="space-y-3">
                {benefits.map((b, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm" style={{ color: 'var(--foreground)' }}>
                    <span className="text-lg">{b.icon}</span>
                    <span>{b.text}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-base font-medium mb-3" style={{ color: 'var(--foreground)' }}>
                Vị trí khách sạn
              </h3>
              <div className="map-container rounded-2xl overflow-hidden" style={{ height: '200px' }}>
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3875.5!2d109.2237!3d13.7765!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTPCsDQ2JzM1LjQiTiAxMDnCsDEzJzI1LjMiRQ!5e0!3m2!1svi!2svn!4v1234567890"
                  title="Bản đồ vị trí Hoàng Vy Hotel - 08 Bùi Tư Toàn, Quy Nhơn, Bình Định"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  style={{ width: '100%', height: '200px', border: 0 }}
                />
              </div>
              <p className="text-xs mt-2" style={{ color: 'var(--muted)' }}>
                📍 08 Bùi Tư Toàn, P. Nguyễn Thị Định, TP. Quy Nhơn, Bình Định
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
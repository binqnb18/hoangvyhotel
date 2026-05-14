import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';
import {
  checkBookingRateLimit,
  getClientIp,
  isLikelyDisposableEmail,
  parseBookingRateLimits,
} from '@/lib/bookingAbuseGuard';

const roomLabels: Record<string, string> = {
  single: 'Phòng Đơn (Superior)',
  twin: 'Phòng Đôi Nhỏ (Twin Bed)',
  king: 'Phòng Đôi Lớn (King Bed)',
};

function escapeHtml(text: unknown): string {
  const s = text == null ? '' : String(text);
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validatePhone(phone: string): boolean {
  return /^(0|\+84)[0-9]{9,10}$/.test(phone.replace(/\s/g, ''));
}

const MAX_NAME_LEN = 120;
const MAX_NOTE_LEN = 2000;

export async function POST(req: NextRequest) {
  try {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: 'Thiếu RESEND_API_KEY trên server. Thêm biến môi trường rồi deploy lại.' },
        { status: 500 }
      );
    }

    const ip = getClientIp(req);
    const { windowMs, maxPerIp } = parseBookingRateLimits();
    const ipLimit = checkBookingRateLimit(`ip:${ip}`, maxPerIp, windowMs);
    if (!ipLimit.ok) {
      return NextResponse.json(
        {
          error: `Quá nhiều yêu cầu từ kết nối này. Thử lại sau khoảng ${Math.ceil(ipLimit.retryAfterSec / 60)} phút, hoặc gọi 0868 709 349.`,
          retryAfterSec: ipLimit.retryAfterSec,
        },
        {
          status: 429,
          headers: { 'Retry-After': String(ipLimit.retryAfterSec) },
        }
      );
    }

    const body = await req.json();

    const hp =
      typeof body._facility === 'string'
        ? body._facility.trim()
        : body._facility != null
          ? String(body._facility)
          : '';
    if (hp.length > 0) {
      return NextResponse.json({ error: 'Yêu cầu không hợp lệ.' }, { status: 400 });
    }

    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const checkin = typeof body.checkin === 'string' ? body.checkin : '';
    const checkout = typeof body.checkout === 'string' ? body.checkout : '';
    const roomType = typeof body.roomType === 'string' ? body.roomType : '';
    const quantity = typeof body.quantity === 'string' ? body.quantity : String(body.quantity ?? '1');
    const note = typeof body.note === 'string' ? body.note.trim() : '';
    const nights = Number(body.nights) || 0;
    const totalPrice = Number(body.totalPrice) || 0;

    if (name.length < 2 || name.length > MAX_NAME_LEN) {
      return NextResponse.json({ error: 'Họ tên không hợp lệ' }, { status: 400 });
    }
    if (!validatePhone(phone)) {
      return NextResponse.json({ error: 'Số điện thoại không hợp lệ' }, { status: 400 });
    }
    const digits = phone.replace(/\D/g, '').slice(-9);
    if (digits.length >= 8) {
      const phoneCap = Math.min(12, maxPerIp + 4);
      const phoneLimit = checkBookingRateLimit(`tel:${digits}`, phoneCap, windowMs);
      if (!phoneLimit.ok) {
        return NextResponse.json(
          {
            error: `Số điện thoại này đã gửi quá nhiều yêu cầu. Thử lại sau ${Math.ceil(phoneLimit.retryAfterSec / 60)} phút hoặc gọi hotline.`,
            retryAfterSec: phoneLimit.retryAfterSec,
          },
          {
            status: 429,
            headers: { 'Retry-After': String(phoneLimit.retryAfterSec) },
          }
        );
      }
    }
    if (email && !isValidEmail(email)) {
      return NextResponse.json({ error: 'Email không hợp lệ' }, { status: 400 });
    }
    if (email && isLikelyDisposableEmail(email)) {
      return NextResponse.json(
        { error: 'Vui lòng dùng email thật (không dùng email tạm) để khách sạn liên hệ xác nhận.' },
        { status: 400 }
      );
    }
    if (note.length > MAX_NOTE_LEN) {
      return NextResponse.json({ error: 'Ghi chú quá dài' }, { status: 400 });
    }
    if (!checkin || !checkout || checkout <= checkin) {
      return NextResponse.json({ error: 'Ngày nhận/trả phòng không hợp lệ' }, { status: 400 });
    }
    if (!roomType || !roomLabels[roomType]) {
      return NextResponse.json({ error: 'Loại phòng không hợp lệ' }, { status: 400 });
    }

    const notifyTo = process.env.BOOKING_NOTIFY_EMAIL || 'hoangvyhotelquynhon@gmail.com';
    const from =
      process.env.RESEND_FROM_EMAIL || 'Hoàng Vy Hotel <onboarding@resend.dev>';

    const roomLabel = roomLabels[roomType];
    const priceText =
      totalPrice > 0 ? `${totalPrice.toLocaleString('vi-VN')}đ` : '—';

    const html = `
      <h1>Yêu cầu đặt phòng — Hoàng Vy Hotel</h1>
      <table style="border-collapse:collapse;font-family:system-ui,sans-serif;max-width:560px">
        <tr><td style="padding:6px 12px;border:1px solid #e5e7eb"><strong>Họ tên</strong></td><td style="padding:6px 12px;border:1px solid #e5e7eb">${escapeHtml(name)}</td></tr>
        <tr><td style="padding:6px 12px;border:1px solid #e5e7eb"><strong>Điện thoại / Zalo</strong></td><td style="padding:6px 12px;border:1px solid #e5e7eb">${escapeHtml(phone)}</td></tr>
        <tr><td style="padding:6px 12px;border:1px solid #e5e7eb"><strong>Email</strong></td><td style="padding:6px 12px;border:1px solid #e5e7eb">${email ? escapeHtml(email) : '—'}</td></tr>
        <tr><td style="padding:6px 12px;border:1px solid #e5e7eb"><strong>Nhận phòng</strong></td><td style="padding:6px 12px;border:1px solid #e5e7eb">${escapeHtml(checkin)}</td></tr>
        <tr><td style="padding:6px 12px;border:1px solid #e5e7eb"><strong>Trả phòng</strong></td><td style="padding:6px 12px;border:1px solid #e5e7eb">${escapeHtml(checkout)}</td></tr>
        <tr><td style="padding:6px 12px;border:1px solid #e5e7eb"><strong>Loại phòng</strong></td><td style="padding:6px 12px;border:1px solid #e5e7eb">${escapeHtml(roomLabel)}</td></tr>
        <tr><td style="padding:6px 12px;border:1px solid #e5e7eb"><strong>Số phòng</strong></td><td style="padding:6px 12px;border:1px solid #e5e7eb">${escapeHtml(quantity)}</td></tr>
        <tr><td style="padding:6px 12px;border:1px solid #e5e7eb"><strong>Số đêm (ước tính)</strong></td><td style="padding:6px 12px;border:1px solid #e5e7eb">${nights || '—'}</td></tr>
        <tr><td style="padding:6px 12px;border:1px solid #e5e7eb"><strong>Tổng (ước tính)</strong></td><td style="padding:6px 12px;border:1px solid #e5e7eb">${escapeHtml(priceText)}</td></tr>
        <tr><td style="padding:6px 12px;border:1px solid #e5e7eb;vertical-align:top"><strong>Ghi chú</strong></td><td style="padding:6px 12px;border:1px solid #e5e7eb">${note ? escapeHtml(note).replace(/\n/g, '<br/>') : '—'}</td></tr>
      </table>
      <p style="margin-top:16px;color:#6b7280;font-size:13px">Email được gửi từ form đặt phòng trên website.</p>
    `;

    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send({
      from,
      to: [notifyTo],
      ...(email && isValidEmail(email) ? { replyTo: email } : {}),
      subject: `[Đặt phòng] ${name} — ${checkin} → ${checkout}`,
      html,
    });

    if (error) {
      console.error('Resend error:', error);
      return NextResponse.json(
        { error: error.message || 'Không gửi được email. Kiểm tra domain người gửi trên Resend.' },
        { status: 502 }
      );
    }

    return NextResponse.json({ success: true, id: data?.id });
  } catch (err) {
    console.error('API send-booking:', err);
    return NextResponse.json({ error: 'Lỗi máy chủ' }, { status: 500 });
  }
}

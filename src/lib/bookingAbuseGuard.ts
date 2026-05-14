import type { NextRequest } from 'next/server';

/** Sliding window: số request tối đa / cửa sổ thời gian (mặc định 5 / 15 phút) theo một key (IP). */
const buckets = new Map<string, number[]>();
const MAX_BUCKETS = 5000;

function pruneBucket(key: string, windowMs: number, now: number) {
  const arr = buckets.get(key);
  if (!arr) return [] as number[];
  const next = arr.filter((t) => now - t < windowMs);
  if (next.length === 0) buckets.delete(key);
  else buckets.set(key, next);
  return next;
}

function capMapSize() {
  if (buckets.size <= MAX_BUCKETS) return;
  const drop = buckets.size - Math.floor(MAX_BUCKETS * 0.7);
  const keys = [...buckets.keys()].slice(0, drop);
  for (const k of keys) buckets.delete(k);
}

export function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim();
    if (first) return first.slice(0, 64);
  }
  const real = req.headers.get('x-real-ip')?.trim();
  if (real) return real.slice(0, 64);
  return 'unknown';
}

export function checkBookingRateLimit(
  key: string,
  maxRequests: number,
  windowMs: number
): { ok: true } | { ok: false; retryAfterSec: number } {
  const now = Date.now();
  const arr = pruneBucket(key, windowMs, now);
  if (arr.length >= maxRequests) {
    const oldest = arr[0]!;
    const retryAfterSec = Math.max(1, Math.ceil((windowMs - (now - oldest)) / 1000));
    return { ok: false, retryAfterSec };
  }
  arr.push(now);
  buckets.set(key, arr);
  capMapSize();
  return { ok: true };
}

const DISPOSABLE_EMAIL_PARTS = [
  'mailinator',
  'guerrillamail',
  '10minutemail',
  'temp-mail',
  'yopmail',
  'throwaway',
  'trashmail',
  'fakeinbox',
  'getnada',
  'maildrop',
  'dispostable',
  'mintemail',
  'sharklasers',
  'grr.la',
  'mailnesia',
  'tempmail',
  'burnermail',
  'moakt',
  'emailondeck',
];

export function isLikelyDisposableEmail(email: string): boolean {
  const lower = email.toLowerCase();
  const at = lower.indexOf('@');
  if (at < 0) return false;
  const domain = lower.slice(at + 1);
  return DISPOSABLE_EMAIL_PARTS.some((p) => domain.includes(p));
}

export function parseBookingRateLimits() {
  const windowMin = Math.min(
    60,
    Math.max(5, Number(process.env.BOOKING_RATE_WINDOW_MIN) || 15)
  );
  const maxPerIp = Math.min(
    30,
    Math.max(2, Number(process.env.BOOKING_MAX_PER_IP) || 5)
  );
  return { windowMs: windowMin * 60 * 1000, maxPerIp };
}

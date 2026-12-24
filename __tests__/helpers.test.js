import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { formatPhone, suggestEmail, submitForm } from '@/lib/formHelpers';
import { rememberReferral, referralFields, shareCode, shareLink } from '@/lib/referral';
import { findEntries } from '@/lib/search';
import { nearestPages } from '@/lib/site-nav';
import { forget, load, save } from '@/lib/store';
import { debounce } from '@/lib/timing';

beforeEach(() => window.localStorage.clear());
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe('smart form help', () => {
  it.each([
    ['9876543210', '+91 98765 43210'],
    ['+91-98765 43210', '+91 98765 43210'],
    ['09876543210', '+91 98765 43210'],
    ['9198765', '9198765'],
    ['9198765432', '+91 91987 65432'],
    ['hello', 'hello'],
  ])('writes the number %s as %s', (typed, shown) => expect(formatPhone(typed)).toBe(shown));

  it.each([
    ['riya@gmial.com', 'riya@gmail.com'],
    ['riya@gmail.con', 'riya@gmail.com'],
    ['riya@gamil.com', 'riya@gmail.com'],
    ['riya@yaho.com', 'riya@yahoo.com'],
    ['riya@gmail.com', ''],
    ['riya@mail.com', ''],
    ['riya@glowstudio.in', ''],
    ['riya@yahoo.co.in', ''],
    ['riya', ''],
  ])('for %s suggests "%s"', (typed, better) => expect(suggestEmail(typed)).toBe(better));

  it('explains a lost connection in plain words', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('Failed to fetch')));
    await expect(submitForm('/api/x', {})).rejects.toThrow('Check your internet');
  });
});

describe('notes kept in the browser', () => {
  it('forgets a note that is too old', () => {
    vi.useFakeTimers({ now: 1_000_000 });
    save('x', { a: 1 });
    expect(load('x', 5000)).toEqual({ a: 1 });
    vi.setSystemTime(1_006_000);
    expect(load('x', 5000)).toBeNull();
    expect(load('x')).toEqual({ a: 1 });
    forget('x');
    expect(load('x')).toBeNull();
  });

  it('survives a broken note', () => {
    window.localStorage.setItem('swalook:x', '{oops');
    expect(load('x')).toBeNull();
  });
});

describe('referral links', () => {
  it('remembers the first person who shared, and ignores rubbish', () => {
    rememberReferral('?ref=<script>');
    expect(referralFields().referredBy).toBe('');
    rememberReferral('?ref=K3M9XQ');
    rememberReferral('?ref=second');
    expect(referralFields().referredBy).toBe('k3m9xq');
  });

  it('gives each visitor one random code and never credits their own link', () => {
    const code = shareCode();
    expect(code).toMatch(/^[a-z0-9]{6}$/);
    expect(shareCode()).toBe(code);
    expect(shareLink()).toBe(`https://swalook.in/?ref=${code}`);
    rememberReferral(`?ref=${code}`);
    expect(referralFields().referredBy).toBe('');
  });
});

describe('site search', () => {
  const entries = [
    { kind: 'page', title: 'Billing and POS', words: 'invoice gst', text: 'Daily Operations', href: '/a' },
    { kind: 'question', title: 'How does Swalook handle daily billing?', text: 'GST invoices', href: '/b' },
    { kind: 'article', title: 'Salon marketing ideas', text: 'Offers and posters', href: '/c' },
  ];
  it('puts the page first and needs every word', () => {
    expect(findEntries(entries, 'bill').map((x) => x.href)).toEqual(['/a', '/b']);
    expect(findEntries(entries, 'GST invoice').map((x) => x.href)).toEqual(['/a', '/b']);
    expect(findEntries(entries, 'billing posters')).toEqual([]);
    expect(findEntries(entries, '  ')).toEqual([]);
  });
});

describe('page not found', () => {
  it('finds the page an old address meant', () => {
    expect(nearestPages('/salon-marketing-templates')[0].href).toBe('/salon-marketing');
    expect(nearestPages('/appointments')[0].href).toBe('/salon-appointment-scheduling-software');
    expect(nearestPages('/xyzzy')).toEqual([]);
  });
});

describe('debounce', () => {
  it('runs once, with the last value', () => {
    vi.useFakeTimers();
    const fn = vi.fn();
    const later = debounce(fn, 100);
    later('a');
    later('b');
    vi.advanceTimersByTime(99);
    expect(fn).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1);
    expect(fn.mock.calls).toEqual([['b']]);
    later('c');
    later.cancel();
    vi.advanceTimersByTime(200);
    expect(fn).toHaveBeenCalledTimes(1);
  });
});

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  ATTR_STORAGE_KEY,
  buildWhatsAppHref,
  mergeAttributionFromUrl,
  readStoredAttribution,
} from '@/app/salon-software/adsConfig';

const decodedText = (href) => decodeURIComponent(new URL(href).searchParams.get('text'));

describe('buildWhatsAppHref', () => {
  it('uses the generic message when no details are given', () => {
    const href = buildWhatsAppHref();
    expect(href.startsWith('https://wa.me/919870103761?text=')).toBe(true);
    expect(decodedText(href)).toBe('Hi Swalook, I would like to know more about your salon CRM.');
  });

  it('includes whichever details are given', () => {
    expect(decodedText(buildWhatsAppHref({ name: 'Riya', salonName: 'Glow', mobile: '98765' }))).toBe(
      'Hi Swalook, I tried the ads form. Name: Riya. Salon: Glow. Phone: 98765. Please call me back.',
    );
    expect(decodedText(buildWhatsAppHref({ mobile: '98765' }))).toBe(
      'Hi Swalook, I tried the ads form. Phone: 98765. Please call me back.',
    );
    expect(decodedText(buildWhatsAppHref({ salonName: 'Glow' }))).toBe(
      'Hi Swalook, I tried the ads form. Salon: Glow. Please call me back.',
    );
  });
});

describe('attribution storage', () => {
  beforeEach(() => {
    sessionStorage.clear();
    window.history.replaceState({}, '', '/salon-software');
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('returns nothing when nothing is stored', () => {
    expect(readStoredAttribution()).toEqual({});
  });

  it('returns a stored attribution object', () => {
    sessionStorage.setItem(ATTR_STORAGE_KEY, JSON.stringify({ gclid: 'abc' }));
    expect(readStoredAttribution()).toEqual({ gclid: 'abc' });
  });

  it.each([['not json'], ['null'], ['"text"']])('ignores unusable stored value %s', (raw) => {
    sessionStorage.setItem(ATTR_STORAGE_KEY, raw);
    expect(readStoredAttribution()).toEqual({});
  });

  it('returns nothing when storage is unavailable', () => {
    vi.spyOn(window.Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('blocked');
    });
    expect(readStoredAttribution()).toEqual({});
  });

  it('merges URL parameters over stored ones and persists them', () => {
    sessionStorage.setItem(ATTR_STORAGE_KEY, JSON.stringify({ gclid: 'old', utm_source: 'google' }));
    window.history.replaceState({}, '', '/salon-software?gclid=new&utm_campaign=winter&other=ignored');

    const merged = mergeAttributionFromUrl();

    expect(merged).toEqual({ gclid: 'new', utm_source: 'google', utm_campaign: 'winter' });
    expect(JSON.parse(sessionStorage.getItem(ATTR_STORAGE_KEY))).toEqual(merged);
  });

  it('does not write anything when there is no attribution', () => {
    expect(mergeAttributionFromUrl()).toEqual({});
    expect(sessionStorage.getItem(ATTR_STORAGE_KEY)).toBeNull();
  });

  it('still returns the attribution when storing it fails', () => {
    window.history.replaceState({}, '', '/salon-software?gclid=abc');
    vi.spyOn(window.Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('quota');
    });
    expect(mergeAttributionFromUrl()).toEqual({ gclid: 'abc' });
  });
});

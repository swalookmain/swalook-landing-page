import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { blogArticleMap, getBlogPostBySlug } from '@/components/blog/blogData';
import { AW_CONVERSIONS, gtagAdsConversion, gtagEvent, gtagPageview, gtagSetUserData, toIndiaE164 } from '@/lib/analytics';
import { mainTopic, readTimeOf, topicsOf } from '@/lib/blog-topics';
import { formatPhone, suggestEmail } from '@/lib/formHelpers';
import { tooMany } from '@/lib/lead-email';
import { referralFields, rememberReferral } from '@/lib/referral';
import { resultDescription } from '@/lib/search-result';
import { findEntries } from '@/lib/search';
import { relatedPosts, withoutMissingPosts } from '@/lib/site-posts';
import { save } from '@/lib/store';
import { throttle } from '@/lib/timing';

beforeEach(() => window.localStorage.clear());
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

describe('analytics', () => {
  it('stays silent until the Google tag has loaded', () => {
    vi.stubGlobal('gtag', undefined);
    expect(() => {
      gtagEvent('x');
      gtagPageview('/about');
      gtagSetUserData({ email: 'a@b.in' });
      gtagAdsConversion(AW_CONVERSIONS.callClick);
    }).not.toThrow();
  });

  it('reports page views, and only the details that were given', () => {
    const gtag = vi.fn();
    vi.stubGlobal('gtag', gtag);
    gtagPageview('/about');
    gtagPageview('');
    gtagSetUserData({ email: ' Riya@Example.com ' });
    gtagSetUserData({ phoneNumber: '+919876500001' });
    gtagSetUserData({});
    expect(gtag.mock.calls).toEqual([
      ['config', 'G-F1Z96JJDJK', { page_path: '/about' }],
      ['set', 'user_data', { email: 'riya@example.com' }],
      ['set', 'user_data', { phone_number: '+919876500001' }],
    ]);
    expect(toIndiaE164('12345')).toBeNull();
    expect(toIndiaE164(undefined)).toBeNull();
  });
});

describe('throttle', () => {
  it('runs once per frame with the newest value, and can be stopped', () => {
    vi.useFakeTimers();
    const fn = vi.fn();
    const soon = throttle(fn);
    soon(1);
    soon(2);
    expect(fn).not.toHaveBeenCalled();
    vi.advanceTimersByTime(20);
    expect(fn.mock.calls).toEqual([[2]]);
    soon(3);
    soon.cancel();
    vi.advanceTimersByTime(50);
    expect(fn).toHaveBeenCalledTimes(1);
  });
});

describe('empty and unusual values', () => {
  it('copes with fields that were never filled', () => {
    expect(formatPhone(undefined)).toBeUndefined();
    expect(suggestEmail(undefined)).toBe('');
    rememberReferral('');
    expect(referralFields().referredBy).toBe('');
  });

  it('says when the browser refuses to keep a note', () => {
    vi.stubGlobal('localStorage', { setItem: () => { throw new Error('full'); } });
    expect(save('x', 1)).toBe(false);
  });

  it('finds a word in the middle of a title', () => {
    expect(findEntries([{ kind: 'page', title: 'Overbooking', href: '/a' }], 'book')).toHaveLength(1);
  });

  it('keeps a description whose sentence ends exactly at the limit', () => {
    const exact = `${'a'.repeat(157)}.`;
    expect(resultDescription(`${exact} And more.`)).toBe(exact);
  });

  it('forgets visitors whose ten minutes are over', () => {
    const from = (ip) => ({ headers: new Map([['x-forwarded-for', ip]]) });
    const start = 1_000_000;
    for (let i = 0; i < 8; i++) expect(tooMany(from('198.51.100.7'), start)).toBe(false);
    expect(tooMany(from('198.51.100.7'), start + 1000)).toBe(true);
    expect(tooMany(from('198.51.100.8'), start + 11 * 60 * 1000)).toBe(false);
    expect(tooMany(from('198.51.100.7'), start + 11 * 60 * 1000)).toBe(false);
  });
});

describe('blog posts', () => {
  it('reads topics however the CRM writes them', () => {
    expect(topicsOf({ categories: [{ name: 'A' }, { label: 'B' }, 'C'] })).toEqual(['A', 'B', 'C']);
    expect(mainTopic({ title: 'x', slug: 'x', category: 'Salon Software' })).toBe('Salon Software');
    expect(mainTopic({ title: 'x', slug: 'x' })).toBe('');
  });

  it('shows a reading time for every post', () => {
    expect(readTimeOf({ readTime: '9 min read' })).toBe('9 min read');
    expect(readTimeOf({ readingTimeMinutes: 4 })).toBe('4 min read');
    expect(readTimeOf({})).toBe('6 min read');
  });

  it('puts the newest of equally close posts first, and posts without a date last', () => {
    const all = [{ slug: 'none' }, { slug: 'old', createdAt: '2026-01-01' }, { slug: 'new', publishedAt: '2026-05-01' }];
    expect(relatedPosts({ slug: 'me' }, all).map(({ slug }) => slug)).toEqual(['new', 'old', 'none']);
  });

  it('leaves blocks without a list of links alone', () => {
    const blocks = [{ type: 'paragraph', data: { text: 'Hi' } }, { type: 'richText', data: {} }];
    expect(withoutMissingPosts(blocks, [])).toEqual(blocks);
  });

  it('gives the site version of a post, with defaults for what is missing', () => {
    expect(getBlogPostBySlug('nothing')).toBeNull();
    expect(getBlogPostBySlug('salon-crm-vs-excel').contentBlocks.length).toBeGreaterThan(5);
    blogArticleMap.bare = { title: 'Bare', slug: 'bare', excerpt: 'Short', coverImage: '/c.jpg' };
    expect(getBlogPostBySlug('bare')).toMatchObject({ contentBlocks: [], seoTitle: 'Bare', seoDescription: 'Short', ogImage: '/c.jpg' });
    delete blogArticleMap.bare;
  });

  it('uses the backend on this computer when no address is set, and answers without page numbers', async () => {
    vi.resetModules();
    vi.stubEnv('NEXT_PUBLIC_API_URL', '');
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, status: 200, json: async () => ({ success: true, data: { items: [{ slug: 'a' }] } }) });
    vi.stubGlobal('fetch', fetchMock);
    const { fetchPublishedPosts } = await import('@/lib/blog-public');
    expect(await fetchPublishedPosts()).toEqual({ posts: [{ slug: 'a' }], complete: true });
    expect(fetchMock.mock.calls[0][0]).toContain('http://localhost:8000/api/v1/public/blog/posts');
  });
});

import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { blogPosts } from '@/components/blog/blogData';
import { mainTopic, topicsOf } from '@/lib/blog-topics';

const crm = (slug, topics, more = {}) => ({ slug, title: slug.replace(/-/g, ' '), categories: topics.map((name) => ({ name })), publishedAt: '2026-11-02', ...more });
const answer = (data, meta = {}, status = 200) => ({ ok: status < 400, status, json: async () => ({ success: status < 400, data, meta }) });

let site;
beforeEach(async () => {
  vi.resetModules();
  vi.stubGlobal('fetch', vi.fn());
  vi.stubEnv('NEXT_PUBLIC_API_URL', 'https://api.test');
  site = { ...(await import('@/lib/site-posts')), ...(await import('@/lib/blog-public')) };
});
afterEach(() => { vi.unstubAllGlobals(); vi.unstubAllEnvs(); vi.useRealTimers(); });

test('lists the site posts and every page of CRM posts, the site version first', async () => {
  const twin = blogPosts[0].slug;
  fetch.mockImplementation(async (url) => (url.endsWith('page=1') ? answer([crm('one', ['A']), crm(twin, ['A'])], { totalPages: 2 }) : answer([crm('two', ['A'])], { totalPages: 2 })));
  const posts = await site.getPublicPosts();
  expect(posts).toHaveLength(blogPosts.length + 2);
  expect(posts.find(({ slug }) => slug === twin)).toEqual(blogPosts[0]);
});

test('a live page is not rebuilt without the CRM posts when the backend is down or busy', async () => {
  vi.useFakeTimers();
  vi.stubEnv('NODE_ENV', 'production');
  for (const status of [500, 429]) {
    fetch.mockResolvedValue(answer(null, {}, status));
    const list = expect(site.getPublicPosts()).rejects.toThrow();
    const post = expect(site.fetchPostBySlug('one')).rejects.toThrow();
    await vi.runAllTimersAsync();
    await list;
    await post;
  }
  // A build goes on with the site's own posts.
  vi.stubEnv('NEXT_PHASE', 'phase-production-build');
  const built = site.getPublicPosts();
  await vi.runAllTimersAsync();
  expect(await built).toHaveLength(blogPosts.length);
});

test('a post that does not exist is not an error', async () => {
  vi.stubEnv('NODE_ENV', 'production');
  fetch.mockResolvedValue(answer(null, {}, 404));
  expect(await site.fetchPostBySlug('nothing')).toBeNull();
});

test('names the topic that fits the title when a post sits in many', () => {
  expect(mainTopic(crm('salon-inventory-management', ['Salon Operations', 'Lead Management', 'Inventory Management']))).toBe('Inventory Management');
  expect(mainTopic(crm('how-to-calculate-profit', ['Salon Growth', 'Salon Booking']))).toBe('Salon Growth');
  expect(topicsOf({ category: 'Salon Growth' })).toEqual(['Salon Growth']);
});

test('suggests the closest posts, not the ones that sit in every topic', () => {
  const post = crm('a', ['Retention']);
  const all = [post, crm('everywhere', ['Retention', 'B', 'C', 'D']), crm('close', ['Retention']), crm('far', ['B'])];
  expect(site.relatedPosts(post, all, 2).map(({ slug }) => slug)).toEqual(['close', 'everywhere']);
});

test('leaves out links to posts that are not published', () => {
  const link = (slug) => `<li><a href="/blog/${slug}">${slug}</a></li>`;
  const block = (...slugs) => ({ type: 'richText', data: { html: `<h2>You may also like</h2><ul>${slugs.map(link).join('')}</ul>` } });
  const page = { type: 'richText', data: { html: '<ul><li><a href="/about">About</a></li></ul>' } };
  const result = site.withoutMissingPosts([block('here', 'gone'), block('gone'), page], [crm('here', [])]);
  expect(result).toEqual([block('here'), page]);
});

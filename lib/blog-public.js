/**
 * Reads the blog posts that are published from the Super CRM (server side only).
 *
 * How a post gets here: Super CRM → backend (/api/v1/blog) → "publish" → the backend calls
 * /api/revalidate on this site → the answers kept here under the tags below are dropped → the
 * pages read the new post. Without that call a page is at most five minutes old.
 *
 * If the backend cannot be reached the pages stay as they were (keepOldPage).
 */
/* global AbortSignal */
const API_ROOT = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000').replace(/\/+$/, '');

const FETCH_TIMEOUT = 5000;
const RETRY_DELAY_MS = 1000;
const FRESH_FOR = 300; // seconds

export const POSTS_TAG = 'blog-posts';
export const postTag = (slug) => `blog-post-${slug}`;

/** `{ reached, data, meta }`: `reached` is false when the backend gave no real answer (down, too slow, too many requests). */
async function read(path, tags, retries = 1) {
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const res = await fetch(`${API_ROOT}/api/v1/public/blog${path}`, {
        signal: AbortSignal.timeout(FETCH_TIMEOUT),
        next: { revalidate: FRESH_FOR, tags },
      });
      if (res.status === 404) return { reached: true, data: null, meta: {} };
      const json = res.ok ? await res.json() : null;
      if (!json?.success) throw new Error(`HTTP ${res.status}`);
      return { reached: true, data: json.data, meta: json.meta || {} };
    } catch {
      if (attempt < retries) await new Promise((resolve) => setTimeout(resolve, RETRY_DELAY_MS));
    }
  }
  return { reached: false, data: null, meta: {} };
}

/** Every published post, however many pages the backend splits them into. */
export async function fetchPublishedPosts() {
  const page = (number) => read(`/posts?limit=100&page=${number}`, [POSTS_TAG]);
  const listOf = ({ data }) => (Array.isArray(data) ? data : data?.items || []);

  const first = await page(1);
  const others = Math.min(first.meta.totalPages || 1, 20) - 1;
  const rest = await Promise.all(Array.from({ length: others }, (_, i) => page(i + 2)));
  const all = [first, ...rest];
  return { posts: all.flatMap(listOf), complete: all.every(({ reached }) => reached) };
}

/** One published post, or null when there is none. Fails when the backend cannot say. */
export async function fetchPostBySlug(slug) {
  const { reached, data } = await read(`/posts/${encodeURIComponent(slug)}`, [postTag(slug)]);
  if (!reached) keepOldPage();
  return data;
}

/**
 * A page that fails while it is being refreshed stays online as it was. That is better than a copy without the
 * CRM's articles, or a "not found" for one of them. A build, or a site without a backend, goes on with what it has.
 */
export function keepOldPage() {
  const live = process.env.NODE_ENV === 'production' && process.env.NEXT_PHASE !== 'phase-production-build';
  if (live && process.env.NEXT_PUBLIC_API_URL) throw new Error('The blog backend did not answer.');
}

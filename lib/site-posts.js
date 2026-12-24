import { blogPosts } from '@/components/blog/blogData';
import { fetchPublishedPosts, keepOldPage } from '@/lib/blog-public';
import { topicsOf } from '@/lib/blog-topics';

/**
 * Every public blog post: the site's own posts (blogData) plus the ones published from the Super CRM.
 * Where both have the same address the site's own, longer version is shown.
 * `complete` is false when the backend could not be reached.
 */
export async function getAllPosts() {
  const bySlug = new Map(blogPosts.map((post) => [post.slug, post]));
  const { posts, complete } = await fetchPublishedPosts();
  for (const post of posts) {
    if (post?.slug && !bySlug.has(post.slug)) bySlug.set(post.slug, post);
  }
  return { posts: [...bySlug.values()], complete };
}

/** For the lists: the blog page, the search, the sitemap and the feed. */
export async function getPublicPosts() {
  const { posts, complete } = await getAllPosts();
  if (!complete) keepOldPage();
  return posts;
}

const time = (post) => Date.parse(post.publishedAt || post.createdAt) || 0;

/** The posts that share most of their topics with this one, the newest first among equals. */
export function relatedPosts(post, all, limit = 3) {
  const mine = new Set(topicsOf(post));
  const closeness = (other) => {
    const theirs = topicsOf(other);
    const shared = theirs.filter((topic) => mine.has(topic)).length;
    // Some posts sit in twenty topics: sharing one of those says little.
    return shared / (mine.size + theirs.length - shared || 1);
  };
  return all
    .filter(({ slug }) => slug !== post.slug)
    .map((other) => [other, closeness(other)])
    .sort(([a, x], [b, y]) => y - x || time(b) - time(a))
    .slice(0, limit)
    .map(([other]) => other);
}

/** Leaves out list entries that link to a post that is not published (yet), and a list left empty by that. */
export function withoutMissingPosts(blocks, all) {
  const known = new Set(all.map(({ slug }) => slug));
  return blocks
    .map((block) => {
      const html = block?.type === 'richText' && block.data?.html;
      if (!html) return block;
      const kept = html.replace(/<li>\s*<a[^>]*href="(?:https:\/\/swalook\.in)?\/blog\/([^"#?/]+)[^"]*"[^>]*>[\s\S]*?<\/a>\s*<\/li>/gi, (entry, slug) => (known.has(slug) ? entry : ''));
      if (kept === html) return block;
      return /<li>/i.test(kept) ? { ...block, data: { ...block.data, html: kept } } : null;
    })
    .filter(Boolean);
}

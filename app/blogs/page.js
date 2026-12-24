import BlogIndex from './BlogIndex';
import { getPublicPosts } from '@/lib/site-posts';
import { mainTopic, readTimeOf, topicsOf } from '@/lib/blog-topics';

export const revalidate = 300;

/* What the list needs of a post, whether it comes from the site's own articles or from the Super CRM. */
function cardOf(post) {
  const readTime = readTimeOf(post);
  const publishedAt = post.publishedAt || post.published_at || post.createdAt || '';
  return {
    id: post.slug,
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt || '',
    category: mainTopic(post) || 'Salon Growth',
    topics: topicsOf(post),
    words: (post.tags || []).map((tag) => tag?.name || tag).join(' '),
    readTime,
    minutes: parseInt(readTime, 10) || 6,
    publishedAt,
    time: Date.parse(publishedAt) || 0,
    coverImage: post.coverImage || post.ogImage || null,
  };
}

export default async function BlogsPage() {
  const posts = (await getPublicPosts()).map(cardOf).sort((a, b) => b.time - a.time);
  return <BlogIndex posts={posts} />;
}

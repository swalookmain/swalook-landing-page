import { NextResponse } from 'next/server';
import { faqGroups, featureFaqs, stripFaqLinks } from '@/app/faq/faq-data';
import { PAGES } from '@/lib/site-nav';
import { getPublicPosts } from '@/lib/site-posts';
import { topicsOf } from '@/lib/blog-topics';

// Everything the site search can find. Loaded once, when the search box is first opened.
export const revalidate = 300;

export async function GET() {
  const question = (page) => (faq) => ({ kind: 'question', title: faq.q, text: stripFaqLinks(faq.a), href: `${page}#${faq.id}` });
  const posts = await getPublicPosts();

  return NextResponse.json([
    ...PAGES.map((page) => ({ kind: 'page', title: page.label, text: page.group || '', words: page.words || '', href: page.href })),
    ...faqGroups.flatMap((group) => group.items.map(question('/faq'))),
    ...featureFaqs.map(question('/frequently-asked-questions')),
    ...posts.map((post) => ({
      kind: 'article',
      title: post.title,
      text: post.excerpt || '',
      words: topicsOf(post).join(' '),
      href: `/blog/${post.slug}`,
    })),
  ]);
}

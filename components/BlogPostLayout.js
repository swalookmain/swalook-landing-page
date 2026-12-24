'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import aqua from '@/components/aqua/aqua.module.css';
import { Wave } from '@/components/aqua/parts';
import BlogBreadcrumb from '@/components/blog/BlogBreadcrumb';
import { ArticleArrival } from '@/components/blog/ArticleSkeleton';
import BlogCover from '@/components/blog/BlogCover';
import BlogMeta from '@/components/blog/BlogMeta';
import BlogPostCard from '@/components/blog/BlogPostCard';
import ReadingBar from '@/components/blog/ReadingBar';
import SaveButton from '@/components/blog/SaveButton';
import ShareButton from '@/components/blog/ShareButton';
import OnThisPage from '@/components/OnThisPage';
import styles from './BlogPost.module.css';

const API_ROOT = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000').replace(/\/+$/, '');

// Words like "Step-by-Step" stay on one line.
const unbroken = (title) =>
  title.split(/(\S+-\S+-\S+)/).map((part, i) => (i % 2 ? <span key={part} style={{ whiteSpace: 'nowrap' }}>{part}</span> : part));

export default function BlogPostLayout({
  title,
  category,
  children,
  currentSlug,
  readTime = '6 min read',
  publishedAt = '2026-01-01',
  author = 'Swalook Editorial',
  excerpt = '',
  coverImage = null,
  coverImageAlt = '',
  related = [],
}) {
  const viewRecorded = useRef(false);

  useEffect(() => {
    // Only real visits count, not a developer's.
    if (viewRecorded.current || process.env.NODE_ENV !== 'production') return;
    viewRecorded.current = true;

    const rawKey = [navigator.language || 'en', screen.width || 0].join('|');
    const visitorKey = Array.from(new TextEncoder().encode(rawKey))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('')
      .slice(0, 32);

    fetch(`${API_ROOT}/api/v1/public/blog/posts/${encodeURIComponent(currentSlug)}/view`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        visitorKey,
        referrer: document.referrer?.slice(0, 1000) || null,
      }),
    }).catch(() => {});
  }, [currentSlug]);

  return (
    <article className={styles.post}>
      <ArticleArrival />
      <ReadingBar slug={currentSlug} title={title} minutes={parseInt(readTime, 10) || 6} within="article" />

      <header className={styles.top}>
        <div className={styles.topIn}>
          <BlogBreadcrumb title={title} />
          <div className={styles.opening}>
            <div>
              <BlogMeta category={category} readTime={readTime} author={author} publishedAt={publishedAt} />
              <h1 className={styles.title}>{unbroken(title)}</h1>
              {excerpt ? <p className={styles.lead}>{excerpt}</p> : null}
              <div className={styles.actions}>
                <SaveButton slug={currentSlug} title={title} wide />
                <ShareButton slug={currentSlug} title={title} wide />
              </div>
            </div>
            <div className={styles.picture} data-tilt="scene">
              <BlogCover post={{ slug: currentSlug, coverImage }} alt={coverImageAlt || title} eager />
            </div>
          </div>
        </div>
      </header>
      <Wave front="var(--white)" back="var(--w1)" behind="var(--bg)" />

      <div className={styles.container}>
        <aside className={styles.sidebar}>
          <div className={styles.contents}><OnThisPage within="article" /></div>
          <section className={styles.demoCard}>
            <h2>See the product in action</h2>
            <p>Book a demo to see how Swalook helps you understand your customers and grow your salon.</p>
            <div className={styles.actionStack}>
              <Link href="/book-demo" className="btn btn-primary">Book a Demo</Link>
              <Link href="/salon-crm-features" className="btn btn-outline">Explore Salon CRM</Link>
            </div>
          </section>
        </aside>
        <div id="article">{children}</div>
      </div>

      <Wave front="var(--bg)" back="var(--w1)" behind="var(--white)" />
      <section className={styles.more}>
        <div className={styles.moreIn}>
          <div className={styles.moreHead}>
            <h2>Continue reading</h2>
            <Link href="/blogs">All articles</Link>
          </div>
          <div className={styles.cards}>
            {related.map((post) => <BlogPostCard key={post.slug} post={post} small />)}
          </div>
        </div>
      </section>

      <footer className={aqua.last}>
        <Wave front="var(--w2)" back="var(--w1)" behind="var(--bg)" h={84} />
        <div className={aqua.lastBody}>
          <div className={`${aqua.in} ${styles.grow}`}>
            <div>
              <h2>Grow your salon with Swalook</h2>
              <p>See how Swalook helps salons manage clients, appointments, billing, and marketing in one place.</p>
              <div className={styles.actions}>
                <Link href="/book-demo" className="btn btn-primary">Book a Demo</Link>
                <Link href="/blogs" className="btn btn-outline">More articles</Link>
              </div>
            </div>
            <div className={styles.about}>
              <h3>Built for salon growth</h3>
              <p>
                Swalook helps salons improve retention, simplify operations, and turn everyday workflows into
                more repeat revenue.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </article>
  );
}

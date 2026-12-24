'use client';

import { useLayoutEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useLinkStatus } from 'next/link';
import loading from '@/components/loading/Loading.module.css';
import styles from '@/components/BlogPost.module.css';

let wasShown = false;

/* The shape of an article while it is on its way. */
export default function ArticleSkeleton() {
  const line = (width, height = 18) => <span key={`${width}-${height}`} className="skeleton" style={{ width, height, marginTop: 14 }} />;
  return (
    <>
      <div className={styles.top}>
        <div className={`${styles.topIn} ${styles.opening}`}>
          <div className={styles.ghost}>
            {line('min(240px, 60%)')}
            {line('100%', 50)}
            {line('82%', 50)}
            {['96%', '90%', '58%'].map((width) => line(width))}
          </div>
          <div className={`${styles.picture} ${styles.ghost}`}>
            <span className="skeleton" style={{ aspectRatio: '16 / 9', borderRadius: 28 }} />
          </div>
        </div>
      </div>
      <div className={styles.container}>
        <div>{['80%', '94%', '70%', '88%', '76%'].map((width) => line(width))}</div>
        <div>{['96%', '100%', '92%', '64%'].map((width) => line(width))}</div>
      </div>
    </>
  );
}

/* Put inside a <Link> to an article: its shape covers the page when the click has to wait.
   A loading.js would do this too, but it also moves the article out of <main> in the HTML that search engines read. */
export function ArticleOnTheWay() {
  const { pending } = useLinkStatus();
  if (!pending) return null;
  return createPortal(
    <div className={loading.ahead} role="status" onAnimationStart={(e) => { if (e.target === e.currentTarget) wasShown = true; }}>
      <span className="sr-only">Loading the article</span>
      <div className={styles.post}><ArticleSkeleton /></div>
    </div>,
    document.body,
  );
}

/* Lies over an article that has just arrived in the place of its shape, and fades away. */
export function ArticleArrival() {
  const [leaving, setLeaving] = useState(false);
  useLayoutEffect(() => {
    if (wasShown) setLeaving(true);
    wasShown = false;
  }, []);
  if (!leaving) return null;
  return (
    <div className={`${loading.over} ${loading.out} ${loading.leaving}`} aria-hidden="true" onAnimationEnd={(e) => e.target === e.currentTarget && setLeaving(false)}>
      <ArticleSkeleton />
    </div>
  );
}
